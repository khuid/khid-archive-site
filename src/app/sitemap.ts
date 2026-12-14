import type { MetadataRoute } from "next";

// 검색엔진용 페이지 목록 (khid.exhibit.khu.ac.kr/sitemap.xml). 아카이브는 한 페이지라 메인 하나만. 화면에는 안 보임
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: "https://khid.exhibit.khu.ac.kr", priority: 1 }];
}
