import React from "react";
import { useNavigate } from "react-router-dom";

import Button from "./Button";
import { getEmotionImgById } from "../util";

import "./DiaryItem.css";

const DiaryItem = ({ id, emotionId, content, date }) => {
  const navigate = useNavigate();

  const goDetail = () => {
    navigate(`/diary/${id}`);
  };

  const goEdit = () => {
    navigate(`/edit/${id}`);
  };

  return (
    <div className="DiaryItem">
      {/* 감정 이미지 */}
      <div
        onClick={goDetail}
        className={["img_section", `img_section_${emotionId}`].join(" ")}
      >
        <img alt={`emotion${emotionId}`} src={getEmotionImgById(emotionId)} />
      </div>

      {/* 일기 정보 */}
      <div onClick={goDetail} className="info_section">
        <div className="date_wrapper">
          {new Date(parseInt(date)).toLocaleDateString()}
        </div>

        <div className="content_wrapper">{content.slice(0, 25)}</div>
      </div>

      {/* 수정 버튼 */}
      <div className="button_section">
        <Button onClick={goEdit} text="수정하기" />
      </div>
    </div>
  );
};

export default React.memo(DiaryItem);
