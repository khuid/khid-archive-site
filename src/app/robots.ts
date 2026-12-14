import type { MetadataRoute } from "next";

// 검색엔진 안내 (khid.exhibit.khu.ac.kr/robots.txt) — 모든 페이지 수집 허용 + 페이지 목록 위치. 화면에는 안 보임
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: "https://khid.exhibit.khu.ac.kr/sitemap.xml",
  };
}
