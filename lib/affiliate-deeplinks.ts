// 세시간전(3hoursahead) 제휴 딥링크 헬퍼.
//
// 기존 3ha.in 단축 링크(https://3ha.in/r/<id>)가 302 로 보내는 최종 URL 형식을 그대로 재현한다.
// 운영자 세시간전 서브ID 136206 귀속: 모든 링크의 tag / aff_pid / trip_sub1 은 `136206_<via>` 이며,
// via 는 이미 등록된 3ha.in 링크 id 다(같은 계정·같은 서브ID로 귀속되게 하기 위함).
//
// TODO: 세시간전 대시보드에서 귀속(클릭·전환 집계)을 확인한 뒤, 가능하면 상품별 3ha.in 전용 링크로 교체 권장.
//       교체하면 lib/affiliate-links.ts 의 해당 항목 url 만 3ha.in 링크로 바꾸면 된다.

/** 세시간전 아고다 제휴 cid */
export const AGODA_CID = '1917980';
/** 세시간전 클룩 제휴 aid */
export const KLOOK_AID = '15500';
/** 세시간전 트립닷컴 제휴 Allianceid / SID */
export const TRIP_ALLIANCE_ID = '4869586';
export const TRIP_SID = '79540042';
/** 운영자 세시간전 서브ID */
export const OPERATOR_SUB_ID = '136206';

/** 귀속 기준이 되는 기존 3ha.in 링크 id (호텔 그레이서리 신주쿠 아고다 / 시부야 스카이 클룩 / 그레이서리 신주쿠 트립닷컴) */
export const DEFAULT_AGODA_VIA = '684222';
export const DEFAULT_KLOOK_VIA = '684262';
export const DEFAULT_TRIP_VIA = '684441';

function subTag(via: string) {
  return `${OPERATOR_SUB_ID}_${via}`;
}

/** 아고다 호텔 상세로 보내는 제휴 링크. hid 는 아고다 호텔 id. */
export function agodaHotelLink(hid: string, via: string = DEFAULT_AGODA_VIA) {
  return `https://www.agoda.com/partners/partnersearch.aspx?cid=${AGODA_CID}&tag=${subTag(via)}&pcs=1&hid=${hid}`;
}

/** 클룩 상품 페이지로 보내는 제휴 링크. klookUrl 은 https://www.klook.com/ko/activity/... 형식. */
export function klookLink(klookUrl: string, via: string = DEFAULT_KLOOK_VIA) {
  const tag = subTag(via);
  return `https://affiliate.klook.com/redirect?aid=${KLOOK_AID}&aff_pid=${tag}&aff_label1=${tag}&aff_adid=&k_site=${encodeURIComponent(klookUrl)}`;
}

/** 트립닷컴 호텔 상세 URL 에 제휴 파라미터를 붙인다. 이미 ? 가 있으면 & 로 잇는다. */
export function tripLink(tripUrl: string, via: string = DEFAULT_TRIP_VIA) {
  const joiner = tripUrl.includes('?') ? '&' : '?';
  return `${tripUrl}${joiner}Allianceid=${TRIP_ALLIANCE_ID}&SID=${TRIP_SID}&trip_sub1=${subTag(via)}`;
}
