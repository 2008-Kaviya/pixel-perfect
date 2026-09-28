import { useEffect, useRef } from "react";
import ribbonImg from "@/assets/ribbon.jpg";

const VERT = `attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}`;

const FRAG = `precision mediump float;
uniform vec2 r;uniform float t;uniform vec2 m;uniform vec2 v;uniform float amt;uniform sampler2D tex;uniform vec2 ts;
void main(){
  vec2 uv=gl_FragCoord.xy/r;
  float asp=r.x/r.y;
  vec2 d=vec2((uv.x-m.x)*asp,uv.y-m.y);
  float infl=exp(-dot(d,d)*10.)*amt;
  vec2 p=uv;
  // subtle idle flow
  p.y+=0.006*sin(p.x*5.+t*0.6)+0.004*sin(p.x*11.-t*0.9);
  p.x+=0.004*sin(p.y*7.+t*0.5);
  // localized fabric distortion near cursor
  p-=v*infl*0.12;
  p+=normalize(d+1e-4)*infl*0.018*(0.6+0.4*sin(t*3.));
  p+=vec2(-d.y,d.x)*infl*0.05;
  // cover-fit texture, anchored right
  float ta=ts.x/ts.y;vec2 q=p;
  if(asp>ta){q.y=(p.y-0.5)*ta/asp+0.5;}else{q.x=(p.x-1.)*asp/ta+1.;}
  vec3 c=texture2D(tex,vec2(q.x,1.-q.y)).rgb;
  vec3 bg=vec3(0.955,0.945,0.93);
  float a=clamp(length(bg-c)*5.,0.,1.);
  vec3 col=a>0.001?(c-bg*(1.-a))/a:c;
  a*=mix(0.3,0.7,smoothstep(0.15,0.6,uv.x))*smoothstep(0.,0.15,uv.y);
  gl_FragColor=vec4(clamp(col,0.,1.)*a,a);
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

    const uTs = gl.getUniformLocation(prog, "ts");
    const texture = gl.createTexture();
    let ready = false;
    const img = new Image();
    img.onload = () => {
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.uniform2f(uTs, img.width, img.height);
      ready = true;
    };
    img.src = ribbonImg;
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
      if (!visible || !ready) return;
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
