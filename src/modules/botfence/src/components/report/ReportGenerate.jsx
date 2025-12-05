import React, { useRef, useState } from "react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";

// components
// import reportData from "../../data/reportStaticData";
import CoverPage from "./CoverPage";
import OverviewPage from "./OverviewPage";
import TopBlockedIpsPage from "./TopBlockedIpsPage";
import AffectedRoutesPage from "./AffectedRoutesPage";
import CriticalPathsPage from "./CriticalPathsPage";
import TopCountriesPage from "./TopCountriesPage";

export default function ReportGenerate(data) {
  // console.log(data.reportData);
  const pageRefs = useRef([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [progress, setProgress] = useState({ current: 0, total: 0 });

  // Ensure images & fonts inside element have loaded
  const waitForResources = async (el) => {
    if (!el) return;
    const imgs = Array.from(el.querySelectorAll("img"));
    await Promise.all(
      imgs.map(
        (img) =>
          new Promise((res) => {
            if (img.complete) return res();
            img.addEventListener("load", res, { once: true });
            img.addEventListener("error", res, { once: true });
          })
      )
    );
    if (document.fonts && document.fonts.ready) {
      try {
        await document.fonts.ready;
      } catch {}
    }
    // small delay to allow any CSS paints to finish
    await new Promise((r) => setTimeout(r, 50));
  };

  const handleDownloadPdf = async () => {
    const pagesData = [
      { refIndex: 0, component: <CoverPage meta={data.reportData.meta} /> },
      {
        refIndex: 1,
        component: (
          <OverviewPage
            overview={data.reportData.overview}
            activeTrendData={data.reportData.bot_activity_trend}
            botTrafficData={data.reportData.bot_vs_human_traffic}
          />
        ),
      },
      {
        refIndex: 2,
        component: <TopBlockedIpsPage rows={data.reportData.top_blocked_ips} />,
      },
      {
        refIndex: 3,
        component: (
          <AffectedRoutesPage rows={data.reportData.most_affected_routes} />
        ),
      },
      {
        refIndex: 4,
        component: (
          <CriticalPathsPage
            rows={data.reportData.critical_application_paths}
          />
        ),
      },
      {
        refIndex: 5,
        component: (
          <TopCountriesPage
            countries={data.reportData.top_countries_blocked_bot_traffic}
          />
        ),
      },
    ];

    setIsGenerating(true);
    setProgress({ current: 0, total: pagesData.length });

    const pdf = new jsPDF("p", "mm", "a4");
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = pdf.internal.pageSize.getHeight();

    const margin = 10; // mm
    const usableWidth = pdfWidth - margin * 2;
    const usableHeight = pdfHeight - margin * 2;

    try {
      for (let i = 0; i < pagesData.length; i++) {
        const wrapper = pageRefs.current[i];
        if (!wrapper) {
          // still update progress so UI doesn't hang
          setProgress({ current: i + 1, total: pagesData.length });
          continue;
        }

        // wait for resources in this wrapper
        await waitForResources(wrapper);

        // update progress before expensive step so user sees it earlier
        setProgress({ current: i + 1, total: pagesData.length });

        // choose scale: use devicePixelRatio but cap for memory
        const scale = Math.min(
          2.5,
          Math.max(1.5, window.devicePixelRatio || 1.5)
        );

        // IMPORTANT: backgroundColor: null lets html2canvas capture the component's true background.
        const canvas = await html2canvas(wrapper, {
          scale,
          useCORS: true,
          backgroundColor: null,
          allowTaint: false,
          logging: false,
        });

        const imgData = canvas.toDataURL("image/png");

        // image size in mm when drawn at full usable width
        const imgWidthMm = usableWidth;
        const imgHeightMm = (canvas.height * imgWidthMm) / canvas.width;

        // if image is taller than usableHeight, scale it down so it fits a single page
        let drawWidth = imgWidthMm;
        let drawHeight = imgHeightMm;
        if (imgHeightMm > usableHeight) {
          const scaleFactor = usableHeight / imgHeightMm;
          drawWidth = imgWidthMm * scaleFactor;
          drawHeight = imgHeightMm * scaleFactor;
        }

        // center image inside the margins
        const x = margin + (usableWidth - drawWidth) / 2;
        const y = margin + (usableHeight - drawHeight) / 2;

        if (i > 0) pdf.addPage();
        pdf.addImage(imgData, "PNG", x, y, drawWidth, drawHeight);
      }

      // final progress
      setProgress((p) => ({ ...p, current: p.total }));
      pdf.save("BotFence_Report.pdf");
    } catch (err) {
      console.error("PDF generation failed:", err);
      alert("PDF generation failed — check console.");
    } finally {
      // small delay so user sees 100% state before it disappears
      setTimeout(() => {
        setIsGenerating(false);
        setProgress({ current: 0, total: 0 });
      }, 400);
    }
  };

  return (
    <div className="min-h-0 bg-gray-50 p-6">
      <div className="mb-4">
        <button
          onClick={handleDownloadPdf}
          className={`px-4 py-2 rounded-lg shadow text-white ${
            isGenerating
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-green-600 hover:bg-green-700"
          }`}
          disabled={isGenerating}
        >
          {isGenerating ? (
            <div className="flex items-center gap-2">
              {/* simple spinner */}
              <svg
                className="w-4 h-4 animate-spin"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <circle
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="rgba(255,255,255,0.2)"
                  strokeWidth="4"
                />
                <path
                  d="M22 12a10 10 0 00-10-10"
                  stroke="white"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </svg>

              <span className="text-sm">
                Generating PDF
                {progress.total
                  ? ` — ${progress.current}/${progress.total}`
                  : ""}
              </span>
            </div>
          ) : (
            "Download PDF"
          )}
        </button>
      </div>

      {/* Accessible live region for screen readers */}
      <div className="sr-only" aria-live="polite">
        {isGenerating
          ? `Generating PDF. Page ${progress.current} of ${progress.total}.`
          : ""}
      </div>

      {/* Offscreen/visible container (your choice). If you want it offscreen, restore the style used earlier. */}
      <div
      // aria-hidden="true"
      // style={{
      //   position: "absolute",
      //   left: "-99999px",
      //   top: 0,
      //   width: "1100px",
      //   boxSizing: "border-box",
      // }}
      >
        {/* Cover */}
        <div
          ref={(el) => (pageRefs.current[0] = el)}
          style={{ width: "100%", maxWidth: 1100 }}
        >
          <CoverPage meta={data.reportData.meta} />
        </div>

        {/* Overview */}
        <div
          ref={(el) => (pageRefs.current[1] = el)}
          style={{ width: "100%", maxWidth: 1100 }}
        >
          <OverviewPage
            overview={data.reportData.overview}
            activeTrendData={data.reportData.bot_activity_trend}
            botTrafficData={data.reportData.bot_vs_human_traffic}
          />
        </div>

        {/* Top Blocked IPs */}
        <div
          ref={(el) => (pageRefs.current[2] = el)}
          style={{ width: "100%", maxWidth: 1100 }}
        >
          <TopBlockedIpsPage rows={data.reportData.top_blocked_ips} />
        </div>

        {/* Affected Routes */}
        <div
          ref={(el) => (pageRefs.current[3] = el)}
          style={{ width: "100%", maxWidth: 1100 }}
        >
          <AffectedRoutesPage rows={data.reportData.most_affected_routes} />
        </div>

        {/* Critical Paths */}
        <div
          ref={(el) => (pageRefs.current[4] = el)}
          style={{ width: "100%", maxWidth: 1100 }}
        >
          <CriticalPathsPage
            rows={data.reportData.critical_application_paths}
          />
        </div>

        {/* Top Countries */}
        <div
          ref={(el) => (pageRefs.current[5] = el)}
          style={{ width: "100%", maxWidth: 1100 }}
        >
          <TopCountriesPage
            countries={data.reportData.top_countries_blocked_bot_traffic}
          />
        </div>
      </div>
    </div>
  );
}
