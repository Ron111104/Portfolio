"use client";

import { useEffect, useRef } from "react";

const VERT = `attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}`;

// One lit ring. uDir = 0 lights it evenly; uDir = 1 puts the sun behind one edge.
const FRAG = `
precision highp float;
uniform vec2 uRes,uC,uL;
uniform float uT,uR,uOn,uDir;
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
void main(){
  vec2 f=vec2(gl_FragCoord.x,uRes.y-gl_FragCoord.y);
  vec2 p=(f-uC)/uR;
  float d=length(p);
  vec2 n=p/max(d,1e-4);
  float e=d-1.;
  float lit=dot(n,uL)*.5+.5;
  float w=mix(.72+.5*lit,pow(lit,3.)*1.5,uDir);
  w*=.86+.28*noise(n*2.6+vec2(uT*.16,-uT*.11));
  float outside=step(0.,e);
  float rim=exp(-abs(e)*mix(150.,75.,outside));
  float mid=exp(-abs(e)*mix(30.,10.,outside));
  float far=mix(exp(e*8.)*.7,exp(-e*2.7),outside);
  vec3 col=vec3(1.,.97,1.)*rim*1.7+vec3(.52,.38,1.)*mid*1.05+vec3(.09,.09,.95)*far*.8;
  col*=w;
  // a smaller body crossing inside the ring
  vec2 q=p-vec2(.34*sin(uT*.09+.6),.62);
  float dq=length(q)/.42;
  float cres=exp(-abs(dq-1.)*46.)*pow(max(dot(normalize(q+1e-4),normalize(vec2(.75,-.65))),0.),3.);
  col+=vec3(.5,.45,1.)*cres*.9*(1.-uDir)*(1.-outside);
  // sun breaking over the edge
  vec2 s=p-uL*1.04;
  float sd=length(s*vec2(.72,1.));
  float mask=mix(smoothstep(-.10,.02,e),1.,outside);
  col+=uDir*mask*(vec3(1.,.9,.98)*exp(-sd*5.5)*1.7+vec3(.62,.34,1.)*exp(-sd*2.1)*.9+vec3(.12,.1,.95)*exp(-sd*1.05)*.55);
  col*=uOn;
  col=1.-exp(-col*1.45);
  col*=smoothstep(uRes.y,uRes.y*.66,f.y);
  float side=min(f.x,uRes.x-f.x)/uRes.x;
  col*=mix(1.,smoothstep(0.,.16,side)*smoothstep(0.,uRes.y*.16,f.y),uDir);
  col+=(hash(f+fract(uT))-.5)/200.*smoothstep(0.,.06,max(col.r,col.b));
  col=max(col,0.);
  gl_FragColor=vec4(col,max(col.r,max(col.g,col.b)));
}`;

type Props = {
  variant: "hero" | "flare";
  className?: string;
};

export default function Eclipse({ variant, className = "" }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const gl = canvas.getContext("webgl", { premultipliedAlpha: true, antialias: false });
    if (!gl) return; // the CSS ring behind the canvas stays visible

    const compile = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);
    canvas.parentElement!.dataset.live = "true";

    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "a");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const u = (n: string) => gl.getUniformLocation(prog, n);
    const U = { res: u("uRes"), c: u("uC"), l: u("uL"), t: u("uT"), r: u("uR"), on: u("uOn"), dir: u("uDir") };

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const hero = variant === "hero";
    let raf = 0;
    let start = 0;
    let visible = false;
    let mx = 0;
    let lean = 0;
    let cross = 0.58;

    const draw = (now: number) => {
      if (!start) start = now;
      const w = canvas.width;
      const h = canvas.height;
      const t = still ? 8 : (now - start) / 1000;
      const on = still ? 1 : 1 - Math.pow(1 - Math.min(t / 2.2, 1), 3);
      lean += (mx - lean) * 0.05;

      let r: number, cx: number, cy: number, lx: number, ly: number;
      if (hero) {
        const scroll = still ? 0 : Math.min(window.scrollY / window.innerHeight, 1);
        // the ring's lowest point sits where the name crosses it (--cross in globals.css)
        r = Math.min(h * 0.47, w * 0.56) * (1.12 - 0.12 * on + scroll * 0.35);
        cx = w / 2;
        cy = h * cross - r;
        const a = Math.PI / 2 - lean * 0.9 + Math.sin(t * 0.25) * 0.25;
        lx = Math.cos(a);
        ly = Math.sin(a);
      } else {
        r = Math.min(h * 0.27, w * 0.2);
        cx = w * 0.5;
        cy = h * 0.46;
        const a = Math.PI + 0.12 + Math.sin(t * 0.2) * 0.14 + lean * 0.4;
        lx = Math.cos(a);
        ly = Math.sin(a);
      }
      gl.viewport(0, 0, w, h);
      gl.uniform2f(U.res, w, h);
      gl.uniform2f(U.c, cx, cy);
      gl.uniform2f(U.l, lx, ly);
      gl.uniform1f(U.t, t);
      gl.uniform1f(U.r, r);
      gl.uniform1f(U.on, on);
      gl.uniform1f(U.dir, hero ? 0 : 1);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const loop = (now: number) => {
      draw(now);
      raf = requestAnimationFrame(loop);
    };
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(canvas.clientWidth * dpr);
      canvas.height = Math.round(canvas.clientHeight * dpr);
      cross = parseFloat(getComputedStyle(canvas).getPropertyValue("--cross")) || 0.58;
      if (visible) draw(performance.now());
    };
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      cancelAnimationFrame(raf);
      if (!visible) return;
      if (still) draw(performance.now());
      else raf = requestAnimationFrame(loop);
    });
    io.observe(canvas);
    const move = (ev: PointerEvent) => {
      mx = ev.clientX / window.innerWidth - 0.5;
    };
    window.addEventListener("pointermove", move, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", move);
    };
  }, [variant]);

  return (
    <div className={`eclipse eclipse-${variant} ${className}`} aria-hidden="true">
      <canvas ref={ref} className="absolute inset-0 h-full w-full" />
    </div>
  );
}
