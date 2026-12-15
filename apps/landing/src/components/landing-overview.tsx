"use client";

import { useState } from "react";

const COURSES = [
  {
    id: "rc",
    title: "한 달 완성 토익 RC 실전 패키지",
    hours: 18,
    difficulty: "보통",
    positive: "문제를 푼 뒤 오답의 이유까지 짚어줘요.",
    negative: "일부 연습 자료가 최신 출제 유형을 반영하지 않아요.",
    lessons: ["Part 5 접속사 정리", "Part 5 실전 문제 풀기", "Part 6 지문 풀이"],
    review: "틀린 접속사 문제 다시 풀기",
  },
  {
    id: "lc",
    title: "기초부터 다지는 LC 청취 훈련",
    hours: 12,
    difficulty: "쉬움",
    positive: "짧은 대화부터 시작해서 문제 유형에 익숙해지기 쉬워요.",
    negative: "실전 속도로 듣는 연습은 후반부에 나와요.",
    lessons: ["Part 1 사진 묘사 듣기", "Part 2 짧은 응답 구분하기", "Part 2 오답 다시 듣기"],
    review: "헷갈린 사진 묘사 문장 다시 듣기",
  },
  {
    id: "vocab",
    title: "직장인 새벽 30분 영단어 루틴",
    hours: 8,
    difficulty: "입문",
    positive: "출퇴근에 쓸 수 있게 단어가 짧은 분량으로 묶여 있어요.",
    negative: "예문이 적어 문장으로 써 보는 연습은 따로 해야 해요.",
    lessons: ["Day 1 핵심 단어", "Day 2 핵심 단어", "Day 3 핵심 단어"],
    review: "기억이 안 난 단어만 다시 확인하기",
  },
] as const;

const STUDY_SCHEDULES = [
  { id: "three", label: "월·수·금", days: ["월요일", "수요일", "금요일"] },
  { id: "two", label: "화·목", days: ["화요일", "목요일"] },
] as const;

const SCORE_SCALE = [
  { value: 1, meaning: "비추천" },
  { value: 2 },
  { value: 3 },
  { value: 4, meaning: "보통" },
  { value: 5 },
  { value: 6 },
  { value: 7, meaning: "인생 강의" },
];

const LandingOverview = () => {
  const [course, setCourse] = useState<(typeof COURSES)[number]>(COURSES[0]);
  const [schedule, setSchedule] = useState<(typeof STUDY_SCHEDULES)[number]>(STUDY_SCHEDULES[0]);
  const [status, setStatus] = useState("");

  const handleCourseChange = (nextCourse: (typeof COURSES)[number]) => {
    if (nextCourse === course) return;
    setCourse(nextCourse);
    setStatus(`${nextCourse.title}의 장단점, 수강 계획과 복습 예시를 표시했어요.`);
  };

  const handleScheduleChange = (nextSchedule: (typeof STUDY_SCHEDULES)[number]) => {
    setSchedule(nextSchedule);
    setStatus(`${nextSchedule.days.join(", ")} 수강 일정과 복습 예시를 표시했어요.`);
  };

  return (
    <>
      <section className="renewal-shell renewal-hero" aria-labelledby="hero-title">
        <div className="renewal-intro">
          <h1 id="hero-title" className="text-cg-display-lg">
            <span className="whitespace-nowrap">이 강의,</span>{" "}
            <span className="whitespace-nowrap">내 일정에 맞을까?</span>
          </h1>
          <p>강의와 공부할 요일을 골라, 첫 주에 들을 분량을 확인해 보세요.</p>
        </div>
        <section className="workbook" aria-labelledby="comparison-title">
          <div className="workbook-head">
            <h2 id="comparison-title">토익 강의로 체험하기</h2>
            <p>샘플 강의와 일정</p>
          </div>
          <div className="workbook-grid">
            <section className="course-picker" aria-labelledby="picker-title">
              <div className="workbook-pane-heading">
                <h3 id="picker-title">강의 비교</h3>
                <p id="picker-hint">강의를 골라 예시 계획을 확인하세요</p>
              </div>
              <div className="course-grid course-labels" aria-hidden="true">
                <span>강의</span><span>수강 시간</span><span>난이도</span>
              </div>
              <div role="group" aria-label="강의 선택" aria-describedby="picker-hint">
                {COURSES.map((candidate) => (
                  <button
                    key={candidate.id}
                    type="button"
                    className="course-grid course-option"
                    aria-pressed={candidate === course}
                    aria-controls="plan-preview course-evidence"
                    onClick={() => handleCourseChange(candidate)}
                  >
                    <span className="course-title">{candidate.title}</span>
                    <span><span className="sr-only">수강 시간 </span>{candidate.hours}시간</span>
                    <span><span className="sr-only">난이도 </span>{candidate.difficulty}</span>
                  </button>
                ))}
              </div>
            </section>
            <section id="plan-preview" className="study-plan" aria-labelledby="plan-title">
              <div className="workbook-pane-heading">
                <h3 id="plan-title">첫 주 수강 계획</h3>
                <p>한 번에 40분</p>
              </div>
              <div className="schedule-row">
                <span id="schedule-label">공부할 요일</span>
                <div className="schedule-options" role="group" aria-labelledby="schedule-label">
                  {STUDY_SCHEDULES.map((option) => (
                    <label key={option.id}>
                      <input
                        className="sr-only"
                        type="radio"
                        name="study-schedule"
                        checked={schedule === option}
                        onChange={() => handleScheduleChange(option)}
                      />
                      <span>{option.label}</span>
                    </label>
                  ))}
                </div>
              </div>
              <strong key={course.id} className="course-result plan-course">{course.title}</strong>
              <ol className="study-sessions">
                {schedule.days.map((day, index) => (
                  <li key={`${course.id}-${day}`} className="course-result">
                    <span className="study-day">
                      <span aria-hidden="true">{day[0]}</span>
                      <span className="sr-only">{day}</span>
                    </span>
                    <span>{course.lessons[index]}</span>
                    <span>40분</span>
                  </li>
                ))}
              </ol>
            </section>
            <dl id="course-evidence" key={course.id} className="course-result course-evidence">
              <div><dt>좋았던 점</dt><dd>{course.positive}</dd></div>
              <div><dt>아쉬운 점</dt><dd>{course.negative}</dd></div>
            </dl>
          </div>
          <span className="sr-only" role="status">{status}</span>
        </section>
      </section>

      <section id="set1" className="renewal-shell course-guide" aria-labelledby="guide-title">
        <div className="renewal-section-lead">
          <p className="renewal-stage">수강 전</p>
          <h2 id="guide-title"><span className="whitespace-nowrap">내게 맞는</span>{" "}<span className="whitespace-nowrap">강의 고르기</span></h2>
          <p>여러 사이트의 강의를 같은 기준으로 비교하는 기능을 준비 중이에요.</p>
          <figure className="score-figure" aria-labelledby="score-caption">
            <figcaption id="score-caption">체커기의 7점 평가 기준</figcaption>
            <ol className="score-scale" aria-label="1점부터 7점까지">
              {SCORE_SCALE.map(({ value, meaning }) => (
                <li key={value}>{value}<span className="sr-only">점{meaning && `, ${meaning}`}</span></li>
              ))}
            </ol>
            <div className="score-legend" aria-hidden="true">
              <span>비추천</span><span>보통</span><span>인생 강의</span>
            </div>
          </figure>
        </div>
        <dl className="course-guide-list">
          <div>
            <dt>무엇을 더 공부해야 하나요?</dt>
            <dd>토익 듣기가 약하다면 LC부터, 문법과 독해가 부족하다면 RC부터 찾아보세요. 목표와 현재 수준을 기준으로 후보를 좁혀요.</dd>
          </div>
          <div>
            <dt>평점이 비슷하면 뭘 보나요?</dt>
            <dd>평점은 강의를 빠르게 비교할 때 쓰고, 구매 전엔 설명이 자세한지나 연습 자료가 충분한지 같은 장단점을 살펴보세요.</dd>
          </div>
          <div>
            <dt>고른 강의는 어디서 듣나요?</dt>
            <dd>강의 구매와 수강은 원래 강의를 제공하는 사이트에서 이어질 예정이에요.</dd>
          </div>
        </dl>
      </section>

      <section id="set2" className="routine-guide" aria-labelledby="routine-title">
        <div className="renewal-shell routine-inner">
          <div className="renewal-section-lead">
            <p className="renewal-stage">수강 중</p>
            <h2 id="routine-title"><span className="whitespace-nowrap">오늘 듣고,</span>{" "}<span className="whitespace-nowrap">다음에 복습해요</span></h2>
            <p>첫날에 들은 내용은 다음 공부 날에 다시 볼 수 있어요.</p>
          </div>
          <figure className="review-figure" aria-labelledby="review-course">
            <figcaption id="review-course">{course.title}</figcaption>
            <ol className="review-flow">
              <li>
                <p className="review-when"><strong>{schedule.days[0]}</strong><span>수강</span></p>
                <p className="review-activity">{course.lessons[0]}</p>
              </li>
              <li>
                <p className="review-when"><strong>{schedule.days[1]}</strong><span>복습</span></p>
                <p className="review-activity">{course.review}</p>
              </li>
            </ol>
          </figure>
          <p className="routine-note">복습 예시예요. 복습 기능은 베타에서 순차적으로 열릴 예정이에요.</p>
        </div>
      </section>
    </>
  );
};

export default LandingOverview;
