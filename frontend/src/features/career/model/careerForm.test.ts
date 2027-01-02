import { describe, expect, it } from "vitest";
import { type CareerFeatureFormValues, emptyCareerFeature, findFeatureProblems, toCareerFormValues } from "./careerForm";

const filled: CareerFeatureFormValues = {
  title: "앱\n개발",
  body: ["본문"],
  statsTitle: "",
  stats: [{ value: "3", label: "대학" }],
  rows: [{ label: "이름", summary: "요약", body: "내용" }],
};

describe("findFeatureProblems", () => {
  it("모두 채웠거나 숫자와 세부 항목이 없으면 고칠 것이 없다", () => {
    expect(findFeatureProblems(filled)).toEqual([]);
    expect(findFeatureProblems({ ...filled, stats: [], rows: [] })).toEqual([]);
  });

  it("비어 있거나 빈칸뿐인 입력을 알린다", () => {
    expect(findFeatureProblems(emptyCareerFeature)).toEqual(["제목", "본문"]);
    expect(
      findFeatureProblems({
        ...filled,
        title: " \n",
        body: [{ text: " ", emphasis: "bold" }],
        stats: [...filled.stats, { value: "3", label: " " }],
        rows: [{ label: "이름", summary: "요약", body: "" }],
      }),
    ).toEqual(["제목", "본문", "숫자", "세부 항목"]);
  });

  it("본문 길이는 조각을 더해 센다", () => {
    const half = "가".repeat(1000);
    expect(findFeatureProblems({ ...filled, body: [half, { text: half, emphasis: "bold" }] })).toEqual([]);
    expect(findFeatureProblems({ ...filled, body: [half, `${half}가`] })).toEqual(["본문 2000자 초과"]);
  });
});

describe("toCareerFormValues", () => {
  it("없는 숫자와 숫자 제목을 빈 입력으로 바꾼다", () => {
    const { title, body, rows } = filled;
    const entry = { id: "1", organization: "기관", role: "역할", employer: "소속", period: "기간", features: [{ title, body, rows }] };
    expect(toCareerFormValues(entry).features).toEqual([{ title, body, rows, statsTitle: "", stats: [] }]);
  });
});
