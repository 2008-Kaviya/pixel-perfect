import { useEffect, useRef } from "react";

const VERT = `attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}`;

const FRAG = `precision mediump float;
uniform vec2 r;uniform float t;uniform vec2 m;uniform vec2 v;uniform float amt;
float ribbon(vec2 p,float off,float w){
  float c=0.52+off+0.16*sin(p.x*1.5+t*0.22+off*6.)+0.05*sin(p.x*3.4-t*0.31+off*9.);
  float d=p.y-c;
  return exp(-d*d/(w*w));
}
void main(){
  vec2 uv=gl_FragCoord.xy/r;
  float asp=r.x/r.y;
  vec2 p=vec2(uv.x*asp,uv.y);
  vec2 mp=vec2(m.x*asp,m.y);
  vec2 d=p-mp;
  float infl=exp(-dot(d,d)*9.)*amt;
  // localized flow: bend by pointer velocity and a soft swirl
  p+=v*infl*0.9;
  p+=vec2(-d.y,d.x)*infl*0.25;
  p.y+=infl*0.04*sin(t*2.+d.x*12.);
  float a=0.;vec3 col=vec3(0.);
  for(int i=0;i<7;i++){
    float fi=float(i);
    float o=(fi-3.)*0.028;
    float b=ribbon(p,o,0.05+0.012*fi);
    float line=ribbon(p,o,0.0045)*0.55;
    vec3 c=mix(vec3(0.94,0.90,0.83),vec3(0.80,0.71,0.56),fi/6.);
    float w=b*0.07+line*0.22;
    col+=c*w;a+=w;
  }
  a=clamp(a,0.,0.5);
  vec3 outc=a>0.001?col/max(a,0.001)*1.0:vec3(0.);
  float fade=smoothstep(0.,0.18,uv.y)*smoothstep(1.,0.8,uv.y);
  a*=fade;
  gl_FragColor=vec4(outc*a,a);
}`;

export function RibbonField() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl", { premultipliedAlpha: true, alpha: true, antialias: false });
    if (!gl) return;
    const sh = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, sh(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    gl.useProgram(prog);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "a");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const uR = gl.getUniformLocation(prog, "r");
    const uT = gl.getUniformLocation(prog, "t");
    const uM = gl.getUniformLocation(prog, "m");
    const uV = gl.getUniformLocation(prog, "v");
    const uA = gl.getUniformLocation(prog, "amt");

    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isTablet = window.innerWidth < 1024;
    const maxAmt = fine && !reduce ? (isTablet ? 0.5 : 1) : 0;
    const target = { x: 0.5, y: 0.5, inside: false };
    const cur = { x: 0.5, y: 0.5, vx: 0, vy: 0, amt: 0 };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, fine ? 1.5 : 1);
      canvas.width = Math.round(canvas.clientWidth * dpr);
      canvas.height = Math.round(canvas.clientHeight * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const section = canvas.parentElement!;
    const onMove = (e: PointerEvent) => {
      const b = canvas.getBoundingClientRect();
      target.x = (e.clientX - b.left) / b.width;
      target.y = 1 - (e.clientY - b.top) / b.height;
      target.inside = target.x >= 0 && target.x <= 1 && target.y >= 0 && target.y <= 1;
    };
    const onLeave = () => (target.inside = false);
    if (maxAmt) {
      section.addEventListener("pointermove", onMove, { passive: true });
      section.addEventListener("pointerleave", onLeave);
    }

    let visible = true;
    const io = new IntersectionObserver((entries) => (visible = entries[0]?.isIntersecting ?? true));
    io.observe(canvas);

    let raf = 0;
    let last = performance.now();
    const start = last;
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      if (!visible) return;
      const k = 1 - Math.exp(-14 * dt);
      const nx = cur.x + (target.x - cur.x) * k;
      const ny = cur.y + (target.y - cur.y) * k;
      const kv = 1 - Math.exp(-8 * dt);
      cur.vx += ((nx - cur.x) / Math.max(dt, 0.001) * 0.08 - cur.vx) * kv;
      cur.vy += ((ny - cur.y) / Math.max(dt, 0.001) * 0.08 - cur.vy) * kv;
      cur.x = nx;
      cur.y = ny;
      cur.amt += ((target.inside ? maxAmt : 0) - cur.amt) * (1 - Math.exp(-5 * dt));
      const speed = reduce ? 0.3 : fine ? 1 : 0.6;
      gl.uniform2f(uR, canvas.width, canvas.height);
      gl.uniform1f(uT, ((now - start) / 1000) * speed);
      gl.uniform2f(uM, cur.x, cur.y);
      gl.uniform2f(uV, Math.max(-0.4, Math.min(0.4, cur.vx)), Math.max(-0.4, Math.min(0.4, cur.vy)));
      gl.uniform1f(uA, cur.amt);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      section.removeEventListener("pointermove", onMove);
      section.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className="pointer-events-none absolute inset-0 z-0 h-full w-full" />;
}
