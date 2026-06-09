import { useEffect, useRef } from "react";
import { assets } from "../assets/assets";
import { useNavigate } from "react-router-dom";
import { useUser } from "@clerk/clerk-react";
import { useClerk } from "@clerk/clerk-react";

export default function Hero() {
  const canvasRef = useRef(null);
  const navigate = useNavigate();
  const { isSignedIn } = useUser();
  const { redirectToSignIn } = useClerk();

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    let w, h;
    let animationId = null;
    let running = true;

    const resize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };

    resize();
    window.addEventListener("resize", resize);

    const cx = () => w / 2;
    const cy = () => h / 2;
    const holeRadius = 90;

    const stars = Array.from({ length: 700 }, () => {
      const angle = Math.random() * Math.PI * 2;
      const radius = Math.random() * Math.max(w, h);
      return {
        angle,
        radius,
        speed: Math.random() * 0.0008 + 0.0003,
        size: Math.random() * 1.2 + 0.3,
      };
    });

    function drawDisk() {
      for (let i = 0; i < 120; i++) {
        const r = holeRadius + i * 1.6;
        ctx.beginPath();
        ctx.arc(cx(), cy(), r, 0, Math.PI * 2);
        ctx.strokeStyle = "rgba(120,180,255,0.015)";
        ctx.stroke();
      }
    }

    function draw() {
      if (!running) {
  animationId = requestAnimationFrame(draw);
  return;
}
      ctx.fillStyle = "rgba(0,0,0,0.35)";
      ctx.fillRect(0, 0, w, h);

      stars.forEach((s) => {
        s.angle += s.speed;
        s.radius -= 0.05;

        const x = cx() + Math.cos(s.angle) * s.radius;
        const y = cy() + Math.sin(s.angle) * s.radius;

        ctx.beginPath();
        ctx.arc(x, y, s.size, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(200,220,255,0.85)";
        ctx.fill();

        if (s.radius < holeRadius + 10) {
          s.radius = Math.random() * Math.max(w, h);
        }
      });

      drawDisk();

      ctx.beginPath();
      ctx.arc(cx(), cy(), holeRadius, 0, Math.PI * 2);
      ctx.fillStyle = "black";
      ctx.fill();

      const g = ctx.createRadialGradient(
        cx(),
        cy(),
        holeRadius,
        cx(),
        cy(),
        holeRadius + 120
      );
      g.addColorStop(0, "rgba(80,120,255,0.25)");
      g.addColorStop(1, "transparent");

      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(cx(), cy(), holeRadius + 120, 0, Math.PI * 2);
      ctx.fill();

      animationId = requestAnimationFrame(draw);
    }

    // 🚨 STOP animation when hero is left
    const onScroll = () => {
  if (window.scrollY > h * 0.9) {
    if (running) {
      running = false;
      if (animationId) {
        cancelAnimationFrame(animationId);
        animationId = null;
      }
    }
  } else {
    if (!running) {
      running = true;
      animationId = requestAnimationFrame(draw);
    }
  }
};
window.addEventListener("scroll", onScroll, { passive: true });
animationId = requestAnimationFrame(draw);

    return () => {
      running = false;
      if (animationId) cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);
  

  return (
    <section className="relative w-full h-screen overflow-hidden bg-black flex items-center justify-center text-white">
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      <div className="absolute inset-0 bg-[radial-gradient(circle,transparent_35%,black_85%)]" />

      <div className="relative z-10 text-center px-6">
        <h1 className="text-5xl md:text-7xl font-black tracking-tight leading-[1.08]">
          <span className="block">Create amazing contents</span>
          <span className="block">with AI tools</span>
        </h1>

        <p className="mt-6 text-white/75 text-lg">
          Transform your content creation with our suite of premium AI tools.
          <br />
          Write articles, generate images, and enhance your workflow.
        </p>

        <div className="mt-8 flex items-center justify-center gap-4">
          <button
            className="bg-indigo-600 hover:bg-indigo-500 transition px-8 py-3 rounded-2xl font-medium cursor-pointer"
            onClick={() => {
              if (!isSignedIn){
                redirectToSignIn({ redirectUrl: "/ai" });
              }
              else{
                navigate('/ai');
              }
            }}
          >
            Start creating now
          </button>

          <button className="bg-white/10 hover:bg-white/20 transition px-8 py-3 rounded-2xl font-medium backdrop-blur cursor-pointer">
            Watch demo
          </button>
        </div>

        <div className="flex item-center justify-center gap-4 mt-8 mx-auto text-white/75">
          <img src={assets.user_group} alt="" className="h-8" />
          Trusted by 10K+ people
        </div>
      </div>
    </section>
  );
}
