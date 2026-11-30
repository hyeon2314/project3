import { useEffect, useReducer, useRef, useState } from "react";

import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import New from "./pages/New";
import Diary from "./pages/Diary";
import Edit from "./pages/Edit";

import {
  DiaryDispatchContext,
  DiaryStateContext,
} from "./contexts/DiaryContext";

import "./App.css";

// 목 데이터
const mockData = [
  {
    id: "mock1",
    date: new Date().getTime(),
    content: "mock1",
    emotionId: 1,
  },
  {
    id: "mock2",
    date: new Date().getTime(),
    content: "mock2",
    emotionId: 2,
  },
  {
    id: "mock3",
    date: new Date().getTime(),
    content: "mock3",
    emotionId: 3,
  },
];

// Reducer
function reducer(state, action) {
  switch (action.type) {
    // 초기 데이터 설정
    case "INIT": {
      return action.data;
    }

    // 일기 생성
    case "CREATE": {
      return [action.data, ...state];
    }

    // 일기 수정
    case "UPDATE": {
      return state.map((it) =>
        String(it.id) === String(action.data.id) ? { ...action.data } : it,
      );
    }

    // 일기 삭제
    case "DELETE": {
      return state.filter((it) => String(it.id) !== String(action.targetId));
    }

    default: {
      return state;
    }
  }
}

function App() {
  // 일기 데이터 관리
  const [data, dispatch] = useReducer(reducer, []);

  // 일기 ID 관리
  const idRef = useRef(0);

  // 데이터 로딩 상태
  const [isDataLoaded, setIsDataLoaded] = useState(false);

  // 일기 생성
  const onCreate = (date, content, emotionId) => {
    dispatch({
      type: "CREATE",
      data: {
        id: idRef.current,
        date: new Date(date).getTime(),
        content,
        emotionId,
      },
    });

    idRef.current += 1;
  };

  // 일기 수정
  const onUpdate = (targetId, date, content, emotionId) => {
    dispatch({
      type: "UPDATE",
      data: {
        id: targetId,
        date: new Date(date).getTime(),
        content,
        emotionId,
      },
    });
  };

  // 일기 삭제
  const onDelete = (targetId) => {
    dispatch({
      type: "DELETE",
      targetId,
    });
  };

  // 초기 데이터 불러오기
  useEffect(() => {
    dispatch({
      type: "INIT",
      data: mockData,
    });

    setIsDataLoaded(true);
  }, []);

  // 데이터 로딩 확인
  if (!isDataLoaded) {
    return <div>데이터를 불러오는 중입니다...</div>;
  } else {
    return (
      <DiaryStateContext.Provider value={data}>
        <DiaryDispatchContext.Provider
          value={{
            onCreate,
            onUpdate,
            onDelete,
          }}
        >
          <div className="App">
            <Routes>
              <Route path="/" element={<Home />} />

              <Route path="/new" element={<New />} />

              <Route path="/diary/:id" element={<Diary />} />

              <Route path="/edit/:id" element={<Edit />} />
            </Routes>
          </div>
        </DiaryDispatchContext.Provider>
      </DiaryStateContext.Provider>
    );
  }
}

export default App;
