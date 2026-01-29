"use client";

import { useRef, useState } from "react";
import * as QRCode from "qrcode";

const ICONS = {
  umkm: "/umkm.png",
  wumkm: "/wumkm.png",
  bumkm: "/bumkm.png",
};

export default function Home() {
  // ✅ FIX: tambahkan tipe + null
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const [url, setUrl] = useState("");
  const [icon, setIcon] = useState(ICONS.umkm);
  const [color, setColor] = useState("#000000");

  const generateQR = async () => {
    if (!url) {
      alert("Masukkan URL");
      return;
    }

    // ✅ FIX: null check
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    await QRCode.toCanvas(canvas, url, {
      width: 280,
      margin: 2,
      errorCorrectionLevel: "H",
      color: {
        dark: color,
        light: "#ffffff",
      },
    });

    if (icon) {
      const img = new Image();
      img.src = icon;

      img.onload = () => {
        const size = 56;
        const x = (canvas.width - size) / 2;
        const y = (canvas.height - size) / 2;

        ctx.fillStyle = "#ffffff";
        ctx.fillRect(x, y, size, size);
        ctx.drawImage(img, x, y, size, size);
      };
    }
  };

  const downloadQR = () => {
    const canvas = canvasRef.current;
    if (!canvas) return; // ✅ FIX

    const link = document.createElement("a");
    link.download = "qr-code.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
  };

  return (
    <main className="wrapper">
      <h1>QR Code Generator</h1>
      <p className="subtitle">Ubah link jadi QR Code dengan ikon</p>

      <input
        type="text"
        placeholder="https://example.com"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
      />

      {/* Icon Preset */}
      <div className="icon-group">
        {Object.entries(ICONS).map(([key, src]) => (
          <button
            key={key}
            type="button"
            className={icon === src ? "icon active" : "icon"}
            onClick={() => setIcon(src)}
          >
            <img src={src} alt={key} />
          </button>
        ))}
      </div>

      {/* Warna QR */}
      <div className="color-picker">
        <label>Warna QR</label>
        <input
          type="color"
          value={color}
          onChange={(e) => setColor(e.target.value)}
        />
      </div>

      <button className="primary" onClick={generateQR}>
        Generate QR
      </button>

      {/* ✅ ref aman */}
      <canvas ref={canvasRef} />

      <button className="secondary" onClick={downloadQR}>
        Download QR
      </button>
    </main>
  );
}
