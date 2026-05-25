"use client";

import dynamic from "next/dynamic";

const ModelViewer = dynamic(() => import("./ModelViewer"), {
  ssr: false,
  loading: () => (
<></>
  ),
});

export default function ModelViewerWrapper() {
  return <ModelViewer />;
}
