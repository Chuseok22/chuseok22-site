import "server-only";
import { requestBackendResponse } from "./backend";
import { isMediaKey } from "./mediaPath";

const relayedHeaders = ["Content-Type", "Cache-Control", "X-Content-Type-Options"];

// 브라우저와 next/image가 백엔드 주소를 몰라도 되게 공개 파일을 같은 출처로 전한다
export async function relayMedia(key: string): Promise<Response> {
  if (!isMediaKey(key)) return new Response(null, { status: 404 });
  try {
    const response = await requestBackendResponse(`/media/public/${key}`);
    if (!response.ok) return new Response(null, { status: response.status === 404 ? 404 : 502 });
    const headers = new Headers();
    for (const name of relayedHeaders) headers.set(name, response.headers.get(name) ?? "");
    // 흘려보내면 느린 브라우저가 백엔드 요청의 제한 시간에 걸려 잘린다. 파일은 10MB 이하다
    return new Response(await response.arrayBuffer(), { headers });
  } catch (error) {
    console.error(error);
    return new Response(null, { status: 502 });
  }
}
