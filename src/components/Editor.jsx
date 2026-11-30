import { useCallback, useEffect, useState } from "react";

import { useNavigate } from "react-router-dom";

import "./Editor.css";
import Button from "./Button";
import EmotionItem from "./EmotionItem";

import { emotionList, getFormattedDate } from "../util";

const Editor = ({ initData, onSubmit }) => {
  const navigate = useNavigate();

  const [state, setState] = useState({
    date: getFormattedDate(new Date()),
    emotionId: 3,
    content: "",
  });

  // 날짜 변경
  const handleChangeDate = (e) => {
    setState((prev) => ({
      ...prev,
      date: e.target.value,
    }));
  };

  // 일기 내용 변경
  const handleChangeContent = (e) => {
    setState((prev) => ({
      ...prev,
      content: e.target.value,
    }));
  };

  // 작성 완료
  const handleSubmit = useCallback(() => {
    onSubmit(state);
  }, [onSubmit, state]);

  // 취소하기
  const handleGoBack = useCallback(() => {
    navigate(-1);
  }, [navigate]);

  // 감정 선택
  const handleChangeEmotion = useCallback((emotionId) => {
    setState((prev) => ({
      ...prev,
      emotionId,
    }));
  }, []);

  // 기존 일기 데이터 불러오기
  useEffect(() => {
    if (initData) {
      setState({
        ...initData,
        date: getFormattedDate(new Date(initData.date)),
      });
    }
  }, [initData]);

  return (
    <div className="Editor">
      {/* 날짜 입력 */}
      <div className="editor_section">
        <h4>오늘의 날짜</h4>

        <div className="input_wrapper">
          <input type="date" value={state.date} onChange={handleChangeDate} />
        </div>
      </div>

      {/* 감정 선택 */}
      <div className="editor_section">
        <h4>오늘의 감정</h4>

        <div className="input_wrapper emotion_list_wrapper">
          {emotionList.map((it) => (
            <EmotionItem
              key={it.id}
              {...it}
              onClick={handleChangeEmotion}
              isSelected={state.emotionId === it.id}
            />
          ))}
        </div>
      </div>

      {/* 일기 입력 */}
      <div className="editor_section">
        <h4>오늘의 일기</h4>

        <div className="input_wrapper">
          <textarea
            placeholder="오늘은 어떤 하루였나요?"
            value={state.content}
            onChange={handleChangeContent}
          />
        </div>
      </div>

      {/* 하단 버튼 */}
      <div className="editor_section bottom_section">
        <Button text="취소하기" onClick={handleGoBack} />

        <Button type="positive" text="작성 완료" onClick={handleSubmit} />
      </div>
    </div>
  );
};

export default Editor;
