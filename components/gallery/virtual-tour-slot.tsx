import type { VirtualTourScene } from "@/lib/media-library";

/**
 * Future-ready 360° virtual property tour adapter.
 * Intentionally renders nothing publicly while no owner-approved equirectangular
 * panoramas or authorized virtual-tour embeds exist in VIRTUAL_TOUR_SCENES.
 *
 * Supported providers when assets are supplied:
 * - Pannellum (`pannellum`)
 * - Photo Sphere Viewer (`photo-sphere-viewer`)
 * - Marzipano (`marzipano`)
 * - Authorized external embed (`external-embed`)
 */
export function VirtualTourSlot({
  scenes,
}: {
  scenes: readonly VirtualTourScene[];
}) {
  if (scenes.length === 0) {
    return null;
  }

  return (
    <section
      className="home-shell py-14"
      id="virtual-tour"
      aria-label="360-degree virtual tour"
    >
      <p className="home-eyebrow">Interactive walkthrough</p>
      <h2 className="home-heading">
        360° <em>virtual tour.</em>
      </h2>
      <p className="home-lead">
        {scenes.length} owner-approved panoramic viewpoints configured. Connect your selected viewer (Pannellum / Photo Sphere Viewer / authorized embed) here when panoramic photography is finalized.
      </p>
    </section>
  );
}
