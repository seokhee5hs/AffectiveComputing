/* 회차 목록과 뷰어가 함께 읽는 본편 데이터. id는 공유 링크와 읽음 상태에 사용한다. */
window.WEBTOON_EPISODES = [
  {
    "id": "01",
    "title": "괜찮다는 말",
    "keywords": [
      "감성컴퓨팅",
      "감정 신호"
    ],
    "summary": "개강 첫날, 세 학생은 같은 “괜찮아”를 서로 다르게 받아들인다.",
    "status": "published",
    "thumbnail": "./assets/images/ep01/thumb.webp",
    "thumbnailFallback": "./assets/images/cover.webp",
    "panels": [
      {
        "image": "./assets/images/ep01/panel_01.png",
        "alt": "개강 날 창가 강의실. 왼쪽 준호가 빈 의자를 빼 주고 오른쪽 민서가 크림색 노트를 쥔 채 옅게 웃는다. 소연은 둘 사이의 손짓을 본다.",
        "bubbles": [
          {
            "speaker": "준호",
            "text": "자리 불편하면 바꿀까?",
            "position": "top-left"
          },
          {
            "speaker": "민서",
            "text": "괜찮아.",
            "position": "top-right"
          }
        ],
        "narration": "개강 첫날, 같은 말을 듣고도 세 사람은 다른 것을 보았다."
      },
      {
        "image": "./assets/images/ep01/panel_02.png",
        "alt": "노트 모서리가 구겨지는 손 클로즈업. 왼쪽 뒤 소연의 시선과 화면 오른쪽 아래 민서의 손끝을 연결한다.",
        "bubbles": [
          {
            "speaker": "소연",
            "text": "그런데 아까부터 노트가 구겨지고 있어.",
            "position": "top-left"
          }
        ],
        "narration": "소연은 대답보다 손끝을 먼저 봤다."
      },
      {
        "image": "./assets/images/ep01/panel_03.png",
        "alt": "준호는 의자를 밀어 넣다 멈추고, 민서는 노트를 내려놓고 창가 쪽으로 몸을 기울인다.",
        "bubbles": [
          {
            "speaker": "준호",
            "text": "아, 정말 편하다는 뜻인 줄 알았어.",
            "position": "top-left"
          },
          {
            "speaker": "민서",
            "text": "괜찮긴 한데, 창가 쪽이 더 편해.",
            "position": "top-right"
          }
        ],
        "narration": "같은 대답에도 말하지 않은 사정이 있었다."
      },
      {
        "image": "./assets/images/ep01/panel_04.png",
        "alt": "교수가 빈 칠판 앞에서 얼굴·마이크·심장 모양만 있는 자석을 가운데 층에 붙인다.",
        "bubbles": [
          {
            "speaker": "교수",
            "text": "컴퓨터가 이 장면을 본다면 뭘 단서로 삼을까요?",
            "position": "top-left"
          }
        ],
        "narration": "감성컴퓨팅은 감정의 단서를 인식하고 표현해 상호작용하는 시스템을 연구한다."
      },
      {
        "image": "./assets/images/ep01/panel_05.png",
        "alt": "소연이 노트에 얼굴·파형·손을 도형으로 그려 놓고 손 그림 아래에 연필을 멈춘다.",
        "bubbles": [
          {
            "speaker": "소연",
            "text": "말, 표정, 손짓 중 뭘 믿어야 해요?",
            "position": "top-right"
          }
        ],
        "narration": "한 장면에서도 모을 수 있는 신호는 여러 가지다."
      },
      {
        "image": "./assets/images/ep01/panel_06.png",
        "alt": "교수가 반쯤 감긴 눈 모양 표시창을 가진 실습 장치 모아를 책상에 올린다. 준호가 옆의 전원선을 따라 시선을 내린다.",
        "bubbles": [
          {
            "speaker": "교수",
            "text": "하나만 고르기 전에, 각각 뭘 알려 주는지 봅시다.",
            "position": "top-left"
          }
        ],
        "narration": "세 학생의 실습 책상에 모아가 자리를 잡았다."
      },
      {
        "image": "./assets/images/ep01/panel_07.png",
        "alt": "수업 후 셋이 빈 강의실 창가에서 모아를 둘러싼다. 민서는 구겨진 노트를 펴고 준호는 다음 실험을 위해 마이크를 꺼낸다.",
        "bubbles": [
          {
            "speaker": "준호",
            "text": "같은 말부터 다시 들어 볼까?",
            "position": "top-left"
          },
          {
            "speaker": "민서",
            "text": "응. 이번엔 세 가지로 해 볼게.",
            "position": "top-right"
          }
        ],
        "narration": "다음 실험의 재료는 첫날의 한마디였다."
      }
    ],
    "week": 1,
    "sources": [
      "1주차_감성컴퓨팅 개요_오석희.pdf"
    ]
  },
  {
    "id": "02",
    "title": "한마디에 단서 셋",
    "keywords": [
      "기본감정",
      "다중 모달"
    ],
    "summary": "표정, 목소리, 상황 설명은 때로 서로 다른 이야기를 들려준다.",
    "status": "published",
    "thumbnail": "./assets/images/ep02/thumb.webp",
    "thumbnailFallback": "./assets/images/cover.webp",
    "panels": [
      {
        "image": "./assets/images/ep02/panel_01.png",
        "alt": "팀이 교실 뒤 책상에 작은 종이 가림막을 세운다. 가림막 반대편에서 소연이 먼저 청취할 순서를 제안한다.",
        "bubbles": [
          {
            "speaker": "소연",
            "text": "이번엔 얼굴은 가리고 목소리만 들어 보자.",
            "position": "top-right"
          }
        ],
        "narration": "세 사람은 말은 그대로 두고 관찰하는 단서만 바꿔 보기로 했다."
      },
      {
        "image": "./assets/images/ep02/panel_02.png",
        "alt": "준호가 이어폰을 낀다. 작은 실습용 화면에는 같은 문장을 녹음한 세 개의 서로 다른 파형만 보인다.",
        "bubbles": [
          {
            "speaker": "준호",
            "text": "두 번째는 말끝이 떨려. 긴장한 것 같아.",
            "position": "top-left"
          }
        ],
        "narration": "말의 높낮이와 속도는 단서가 될 수 있다."
      },
      {
        "image": "./assets/images/ep02/panel_03.png",
        "alt": "소연이 음소거한 화면 속 민서의 미소를 본다. 실제 민서는 화면 옆에서 입꼬리를 살짝 올려 같은 표정을 해 보인다.",
        "bubbles": [
          {
            "speaker": "소연",
            "text": "얼굴만 보니까 오히려 즐거워 보여.",
            "position": "top-left"
          }
        ],
        "narration": "이번에는 얼굴 움직임만 관찰했다."
      },
      {
        "image": "./assets/images/ep02/panel_04.png",
        "alt": "민서가 가림막을 접고 셋이 다시 마주 앉는다. 책상에는 발표 순서를 기다리는 빈 카드와 멀리 보이는 실습대가 있다.",
        "bubbles": [
          {
            "speaker": "민서",
            "text": "두 번째는 발표 직전이라고 상상했어. 웃으면서도 떨렸지.",
            "position": "top-right"
          }
        ],
        "narration": "상황을 들은 뒤, 관찰했던 신호들의 의미가 달라졌다."
      },
      {
        "image": "./assets/images/ep02/panel_05.png",
        "alt": "교수가 밝고 가라앉은 색 점을 비어 있는 두 축 위에 놓는다. 소연이 같은 높이에 있는 서로 다른 색 점을 본다.",
        "bubbles": [
          {
            "speaker": "교수",
            "text": "즐거운지와 얼마나 들떠 있는지는 따로 볼 수 있어요.",
            "position": "top-left"
          }
        ],
        "narration": "정서가는 쾌·불쾌, 각성도는 활성화된 정도를 나타낸다."
      },
      {
        "image": "./assets/images/ep02/panel_06.png",
        "alt": "준호가 화면의 얼굴·파형·상황 카드 아이콘 중 하나를 결과로 옮기려 하자, 소연이 나란히 다시 늘어놓는다.",
        "bubbles": [
          {
            "speaker": "준호",
            "text": "셋 중 하나를 정답으로 고를까?",
            "position": "top-left"
          },
          {
            "speaker": "소연",
            "text": "각 단서가 말해 주는 것부터 적자.",
            "position": "top-right"
          }
        ],
        "narration": "다중 모달 접근은 여러 종류의 신호를 함께 살핀다."
      },
      {
        "image": "./assets/images/ep02/panel_07.png",
        "alt": "모아 옆에서 민서가 질문 표시 대신 손바닥을 내밀어 사람에게 확인하는 동작을 한다. 준호는 모아에 소리 센서를 연결하려 한다.",
        "bubbles": [
          {
            "speaker": "민서",
            "text": "헷갈리면 나한테 물어봐도 돼.",
            "position": "top-left"
          },
          {
            "speaker": "준호",
            "text": "모아도 일단 소리부터 받아 보게 하자.",
            "position": "top-right"
          }
        ],
        "narration": "팀은 다음 실습에서 감지와 반응을 연결해 보기로 했다."
      }
    ],
    "week": 2,
    "sources": [
      "2주차 감성컴퓨팅 강의자료.pdf",
      "자료_심리학과 인지과학에서 연구된 감정.pdf"
    ]
  },
  {
    "id": "11",
    "week": 3,
    "title": "되묻는 기계",
    "keywords": [
      "엘리자 효과",
      "웨어러블"
    ],
    "summary": "같은 말에도 되묻는 답은 마음을 이해한 듯 들린다. 팀은 기계가 실제로 받은 단서부터 확인한다.",
    "status": "published",
    "thumbnail": "./assets/images/ep11/thumb.webp",
    "thumbnailFallback": "./assets/images/cover.webp",
    "sources": [
      "3주차 감성컴퓨팅 강의자료.pdf",
      "3주차 감성컴퓨팅 강의자료_감성인식 AI역할.pdf",
      "3주차 감성컴퓨팅 강의자료_감성컴퓨팅미래 소개.pdf"
    ],
    "panels": [
      {
        "image": "./assets/images/ep11/panel_01.png",
        "alt": "창가 실습실에서 소연이 오래된 단말기의 대화창을 보고, 민서는 대답을 기다리듯 몸을 앞으로 기울인다.",
        "bubbles": [
          {
            "speaker": "소연",
            "text": "“발표가 걱정돼.”라고 입력하니까, 다시 이유를 묻네.",
            "position": "top-left"
          }
        ],
        "narration": "초기 대화 프로그램 ELIZA는 패턴에 맞춰 사용자의 말을 질문으로 되돌려 주었다."
      },
      {
        "image": "./assets/images/ep11/panel_02.png",
        "alt": "교수가 단말기 옆에 서로 마주 보는 카드 두 장을 펼친다. 민서는 아직 화면을 바라본다.",
        "bubbles": [
          {
            "speaker": "교수",
            "text": "되묻는 말만으로도 내 마음을 이해한 것처럼 느낄 수 있어요.",
            "position": "top-left"
          }
        ],
        "narration": "이처럼 단순한 응답에 이해나 공감을 읽는 현상을 엘리자 효과라고 부른다."
      },
      {
        "image": "./assets/images/ep11/panel_03.png",
        "alt": "준호가 모아 옆에 카메라와 마이크를 놓고, 사람의 눈과 귀 아이콘이 있는 카드 옆에 놓는다.",
        "bubbles": [
          {
            "speaker": "준호",
            "text": "카메라는 얼굴을, 마이크는 소리를 받는구나.",
            "position": "top-left"
          }
        ],
        "narration": "감성컴퓨팅 시스템은 카메라·마이크·생리 센서처럼 입력의 종류에 따라 다른 특징을 얻는다."
      },
      {
        "image": "./assets/images/ep11/panel_04.png",
        "alt": "준호가 말과 표정이 다른 순간에 기록된 두 장의 카드를 놓고, 민서와 소연이 같은 순간끼리 맞춘다.",
        "bubbles": [
          {
            "speaker": "소연",
            "text": "얼굴이 웃기 시작한 때랑 말한 때를 맞춰야 같이 볼 수 있겠네.",
            "position": "top-right"
          }
        ],
        "narration": "여러 신호를 결합할 때는 서로 다른 신호의 시간대를 맞추고 어긋난 단서도 살핀다."
      },
      {
        "image": "./assets/images/ep11/panel_05.png",
        "alt": "복도에서 걸어온 민서가 손목 장치를 보인다. 소연은 걸음과 긴장 모두 심박에 영향을 줄 수 있다고 말한다.",
        "bubbles": [
          {
            "speaker": "민서",
            "text": "걷고 와서 심장이 빨리 뛴 건데, 긴장했다고 볼 수도 있겠네.",
            "position": "top-left"
          }
        ],
        "narration": "웨어러블 연구는 스트레스 신호를 알아차리고 휴식을 제안하는 데 활용된다. 센서 값에는 움직임과 개인차도 영향을 준다."
      },
      {
        "image": "./assets/images/ep11/panel_06.png",
        "alt": "세 학생은 모아 옆 노트에 숨을 고르는 그림과 휴식을 고르는 두 그림을 놓는다.",
        "bubbles": [
          {
            "speaker": "소연",
            "text": "모아가 답을 정하는 대신, 잠깐 쉬고 싶은지 물어보면 어때?",
            "position": "top-right"
          }
        ],
        "narration": "감지한 단서를 어떻게 제안으로 바꿀지는 다음 실습에서 다시 시험하기로 했다."
      }
    ]
  },
  {
    "id": "03",
    "title": "깜짝, 그리고 생각",
    "keywords": [
      "빠른 반응",
      "느린 해석"
    ],
    "summary": "의자가 넘어지자 모아가 반응하고, 세 학생은 그다음에 할 일을 고민한다.",
    "status": "published",
    "thumbnail": "./assets/images/ep03/thumb.webp",
    "thumbnailFallback": "./assets/images/cover.webp",
    "panels": [
      {
        "image": "./assets/images/ep03/panel_01.png",
        "alt": "교실과 복도가 맞닿은 문 앞에서 빈 의자가 넘어진다. 민서가 어깨를 움츠리는 순간 모아의 산호색 등이 켜진다.",
        "bubbles": [
          {
            "speaker": "준호",
            "text": "모아가 소리에 바로 반응했네.",
            "position": "top-left"
          }
        ],
        "narration": "의자가 바닥에 닿자, 소리 센서가 반응했다."
      },
      {
        "image": "./assets/images/ep03/panel_02.png",
        "alt": "민서가 움찔한 자세 그대로 의자 쪽을 본다. 모아는 같은 밝기의 등을 켠 채 책상 위에 가만히 있다.",
        "bubbles": [
          {
            "speaker": "민서",
            "text": "나도 깜짝 놀랐어. 무슨 소린지는 아직 모르겠어.",
            "position": "top-right"
          }
        ],
        "narration": "반응이 먼저 일어나고, 상황을 이해하는 데는 시간이 걸렸다."
      },
      {
        "image": "./assets/images/ep03/panel_03.png",
        "alt": "소연이 통로를 살펴 사람이 없는 걸 확인한 뒤 의자를 세운다. 준호는 모아의 불이 아직 켜진 걸 본다.",
        "bubbles": [
          {
            "speaker": "준호",
            "text": "볼륨이 기준을 넘으면 켜지게 해 뒀어.",
            "position": "top-left"
          },
          {
            "speaker": "소연",
            "text": "사람은 안 다쳤어. 이제 불은 꺼도 되겠다.",
            "position": "top-right"
          }
        ],
        "narration": "소리 크기는 빠르게 감지할 수 있어도, 무슨 일이 있었는지는 따로 확인해야 했다."
      },
      {
        "image": "./assets/images/ep03/panel_04.png",
        "alt": "교수와 팀이 책상 위에 빠른 반응과 나중 확인을 두 갈래로 배열한다. 한쪽에는 점등 아이콘, 다른 쪽에는 다시 살피는 눈 그림이 있다.",
        "bubbles": [
          {
            "speaker": "교수",
            "text": "먼저 조심하게 하고, 확인한 뒤 반응을 바꿀 수도 있죠.",
            "position": "top-left"
          }
        ],
        "narration": "빠른 처리는 즉시 반응하고, 느린 처리는 상황과 목표를 더 살필 수 있다."
      },
      {
        "image": "./assets/images/ep03/panel_05.png",
        "alt": "민서가 책상 위의 장치에 손을 대고 소연이 노트에 센서와 장치 동작을 연결하는 두 도형을 그린다.",
        "bubbles": [
          {
            "speaker": "민서",
            "text": "몸을 빌리면 무슨 일이 일어났는지 조금은 알겠네.",
            "position": "top-left"
          },
          {
            "speaker": "소연",
            "text": "지금 모아가 받은 건 소리의 크기야.",
            "position": "top-right"
          }
        ],
        "narration": "사람의 신체 신호와 장치의 센서 입력은 각각 상황 판단에 쓰이는 정보다."
      },
      {
        "image": "./assets/images/ep03/panel_06.png",
        "alt": "준호가 손뼉을 치자 불이 다시 켜진다. 그는 잠깐 모아를 들여다보고 경보를 중지하는 손동작을 시험한다.",
        "bubbles": [
          {
            "speaker": "준호",
            "text": "박수에도 켜지네. 큰 소리가 곧 위험은 아니구나.",
            "position": "top-left"
          }
        ],
        "narration": "오경보는 어떤 정보를 더 확인해야 할지 보여 주었다."
      },
      {
        "image": "./assets/images/ep03/panel_08.png",
        "alt": "교실에서 누운 의자 장면을 종이 자동차 모형과 운전석 UX 모형으로 옮겨 실험해 본다.",
        "bubbles": [
          {
            "speaker": "준호",
            "text": "차 안에선 큰 소리만 듣고 운전자가 놀랐다고 할 수 없겠네.",
            "position": "top-left"
          }
        ],
        "narration": "모빌리티에서는 실내 상황과 운전 맥락을 같이 고려해야 오경보를 줄일 수 있다."
      },
      {
        "image": "./assets/images/ep03/panel_09.png",
        "alt": "민서가 종이 운전대 옆에서 쉬어 갈 수 있는 경로와 경고를 끄는 버튼을 비교해 본다.",
        "bubbles": [
          {
            "speaker": "민서",
            "text": "위험을 먼저 알려 주고, 휴식 제안은 내가 고르게 해 줘.",
            "position": "top-right"
          }
        ],
        "narration": "감성 모빌리티 UX는 안전에 필요한 반응과 사용자가 선택할 편의 기능을 구분한다."
      },
      {
        "image": "./assets/images/ep03/panel_07.png",
        "alt": "셋이 모아를 보며 수업을 마친다. 민서가 진정된 얼굴로 웃는데 모아의 표시창도 반쯤 감겨 같은 표정처럼 보인다.",
        "bubbles": [
          {
            "speaker": "민서",
            "text": "잠깐, 쟤도 이제 안심한 얼굴 같은데?",
            "position": "top-right"
          }
        ],
        "narration": "불이 꺼진 순간, 세 사람은 모아의 표정에 마음을 읽었다."
      }
    ],
    "week": 4,
    "sources": [
      "4주차 감성컴퓨팅 강의자료.pdf",
      "4주차 보충자료_모빌리티 감성.pdf"
    ]
  },
  {
    "id": "12",
    "week": 5,
    "title": "힌트만 줄래?",
    "keywords": [
      "음성 AI",
      "적응형 학습"
    ],
    "summary": "모아에게 같은 말을 다르게 건네고, 학습자가 직접 힌트를 고르는 화면을 만들어 본다.",
    "status": "published",
    "thumbnail": "./assets/images/ep12/thumb.webp",
    "thumbnailFallback": "./assets/images/cover.webp",
    "sources": [
      "5주차 감성컴퓨팅 강의자료.pdf",
      "5주차 감성컴퓨팅 강의자료_보충_에듀테크.pdf",
      "5주차 감성컴퓨팅 강의자료_보충_음성 ai.pdf"
    ],
    "panels": [
      {
        "image": "./assets/images/ep12/panel_01.png",
        "alt": "실습대의 마이크 앞에서 민서가 낮고 작은 목소리로 말한다. 준호는 모아 옆에 문장 카드 하나를 올린다.",
        "bubbles": [
          {
            "speaker": "민서",
            "text": "모아야, 괜찮아. 계속해도 돼.",
            "position": "top-left"
          }
        ],
        "narration": "음성 인터페이스에서는 글로 옮긴 내용과 말이 전달되는 방식이 각각 단서가 된다."
      },
      {
        "image": "./assets/images/ep12/panel_02.png",
        "alt": "준호와 소연이 마이크·카드·스피커 그림으로 음성 처리 단계를 놓아 본다.",
        "bubbles": [
          {
            "speaker": "소연",
            "text": "말은 글로 옮기고, 답변은 다시 소리로 내는 거구나.",
            "position": "top-right"
          }
        ],
        "narration": "전형적인 음성 AI 흐름은 음성 인식(STT), 언어 처리, 음성 합성(TTS)으로 나뉜다."
      },
      {
        "image": "./assets/images/ep12/panel_03.png",
        "alt": "동일한 빈 카드 위 두 파형을 나란히 대고 민서가 목소리를 다르게 들려준다.",
        "bubbles": [
          {
            "speaker": "준호",
            "text": "글로 옮기면 같은 문장인데, 멈추는 간격은 다르네.",
            "position": "top-left"
          }
        ],
        "narration": "말의 내용 외에도 억양·속도·휴지가 해석에 영향을 준다."
      },
      {
        "image": "./assets/images/ep12/panel_04.png",
        "alt": "소연과 준호가 학습 화면의 연습 카드 두 장을 비교한다. 한 장에만 빛바랜 별과 회전 화살표가 있다.",
        "bubbles": [
          {
            "speaker": "소연",
            "text": "같은 문제를 다시 푼 이유가 막혀서인지, 더 연습하고 싶어서인지 물어보자.",
            "position": "top-right"
          }
        ],
        "narration": "에듀테크는 풀이 시간·재시도 같은 단서를 종합해 힌트나 다른 난이도를 제안할 수 있다."
      },
      {
        "image": "./assets/images/ep12/panel_05.png",
        "alt": "민서가 두 해법 카드 중에서 힌트 카드를 직접 고른다. 소연은 이를 지켜보며 노트에 그린다.",
        "bubbles": [
          {
            "speaker": "민서",
            "text": "답은 아직 보고 싶지 않아. 힌트만 볼래.",
            "position": "top-left"
          }
        ],
        "narration": "학습자가 도움의 종류를 고르면 시스템의 추정이 곧바로 학습 결정을 대신하는 일을 줄일 수 있다."
      },
      {
        "image": "./assets/images/ep12/panel_06.png",
        "alt": "모아가 부드러운 억양으로 응답한다. 세 사람은 표정이 조금 누그러진 채 화면을 바라본다.",
        "bubbles": [
          {
            "speaker": "민서",
            "text": "같은 답인데 말투가 부드러우니까 배려해 주는 것 같아.",
            "position": "top-right"
          }
        ],
        "narration": "팀은 다음 시간에 감정을 드러내는 응답과 실제 경험 사이의 차이를 살펴보기로 했다."
      }
    ]
  },
  {
    "id": "13",
    "week": 6,
    "title": "위로가 필요할 때",
    "keywords": [
      "감성 지능",
      "Claude의 기능적 감정"
    ],
    "summary": "발표를 연습한 팀은 상황에 맞춰 바뀌는 AI의 응답을 비교하고, 어떤 답이 실제로 도움이 되는지 묻는다.",
    "status": "published",
    "thumbnail": "./assets/images/ep13/thumb.webp",
    "thumbnailFallback": "./assets/images/cover.webp",
    "sources": [
      "6주차 감성컴퓨팅 강의자료 PDF.pdf",
      "6주차 보충자료_Claude_AI_Functional_Emotions.pdf"
    ],
    "panels": [
      {
        "image": "./assets/images/ep13/panel_01.png",
        "alt": "발표 연습을 마친 민서가 노트를 닫고, 소연이 민서에게 지금 어떤 상태인지 먼저 묻는다.",
        "bubbles": [
          {
            "speaker": "소연",
            "text": "방금 어땠어? 조금 쉬고 나서 다시 할까?",
            "position": "top-left"
          }
        ],
        "narration": "감성 지능은 감정을 알아차리고 조절하며 다음 행동에 활용하는 능력을 포함한다."
      },
      {
        "image": "./assets/images/ep13/panel_02.png",
        "alt": "교수와 민서가 긴장이라는 신호를 준비 점검으로 활용하는 짧은 대화를 나눈다.",
        "bubbles": [
          {
            "speaker": "민서",
            "text": "떨린다는 걸 알고 나니까, 발표 첫 문장부터 다시 연습하고 싶어요.",
            "position": "top-right"
          }
        ],
        "narration": "감정을 없애기보다 자신에게 필요한 행동을 정하는 데 활용할 수 있다."
      },
      {
        "image": "./assets/images/ep13/panel_03.png",
        "alt": "준호와 소연이 대화 모델에 실습에 쓰는 두 상황 카드를 넣는다. 한 장은 성공, 한 장은 실수를 그림으로 보여 준다.",
        "bubbles": [
          {
            "speaker": "준호",
            "text": "성공했다고 하면 축하하고, 실수했다고 하면 말투부터 달라져.",
            "position": "top-left"
          }
        ],
        "narration": "Claude 보충자료는 문맥에 따라 달라지는 반응을 기능적 감정의 관점에서 살펴본다."
      },
      {
        "image": "./assets/images/ep13/panel_04.png",
        "alt": "교수가 같은 상황 카드에서 조건 하나만 바꿔 보자고 손을 들어 제안한다.",
        "bubbles": [
          {
            "speaker": "교수",
            "text": "상황을 바꿨을 때 응답이 어떻게 달라지는지 비교해 봅시다.",
            "position": "top-left"
          }
        ],
        "narration": "응답 표현과 행동 변화는 실험할 수 있다. 그것만으로 주관적 감정 경험을 판단하기는 어렵다."
      },
      {
        "image": "./assets/images/ep13/panel_05.png",
        "alt": "민서와 준호가 응답 예시를 나란히 읽는다. 하나는 공감하는 말이고 다른 하나는 선택지를 주는 말이다.",
        "bubbles": [
          {
            "speaker": "민서",
            "text": "위로도 좋지만, 내가 원하는 걸 물어보는 답이 더 편해.",
            "position": "top-right"
          }
        ],
        "narration": "공감처럼 보이는 응답은 사람에게 실제로 어떤 도움이 되는지를 기준으로 평가할 수 있다."
      },
      {
        "image": "./assets/images/ep13/panel_06.png",
        "alt": "모아의 표시창을 보며 세 학생이 응답을 멈추는 버튼과 효과를 확인할 노트를 준비한다.",
        "bubbles": [
          {
            "speaker": "소연",
            "text": "어떤 입력을 넣었는지랑 우리가 받은 답을 둘 다 남겨 두자.",
            "position": "top-left"
          }
        ],
        "narration": "다음 시간에는 모아의 반응을 구성 요소별로 나눠 살핀다."
      }
    ]
  },
  {
    "id": "04",
    "title": "모아는 진짜 걱정했을까",
    "keywords": [
      "감성 지능",
      "기능적 감정"
    ],
    "summary": "모아의 위로를 들은 학생들은 그 반응에 어떤 마음을 읽어 넣었는지 이야기한다.",
    "status": "published",
    "thumbnail": "./assets/images/ep04/thumb.webp",
    "thumbnailFallback": "./assets/images/cover.webp",
    "panels": [
      {
        "image": "./assets/images/ep04/panel_01.png",
        "alt": "민서가 발표 연습을 마치고 모아 옆에 앉는다. 준호가 실습용 위로 응답을 눌러 재생하고, 민서의 굳은 어깨가 내려간다.",
        "bubbles": [
          {
            "speaker": "민서",
            "text": "아까는 정말 걱정해 주는 것 같았어.",
            "position": "top-left"
          },
          {
            "speaker": "준호",
            "text": "내가 넣어 둔 위로 문장을 틀었어.",
            "position": "top-right"
          }
        ],
        "narration": "미리 만든 응답도 듣는 사람에게 위로가 될 수 있다."
      },
      {
        "image": "./assets/images/ep04/panel_02.png",
        "alt": "준호와 소연이 같은 위로 응답을 여러 번 재생해 본다. 모아는 매번 똑같은 각도로 고개를 기울이는 것처럼 보인다.",
        "bubbles": [
          {
            "speaker": "준호",
            "text": "언제 눌러도 같은 응답이 돌아와.",
            "position": "top-left"
          },
          {
            "speaker": "소연",
            "text": "나는 방금 얘가 고민한 줄 알았는데.",
            "position": "top-right"
          }
        ],
        "narration": "발현적 감정은 관찰자가 기계의 행동을 보고 부여한 감정이다."
      },
      {
        "image": "./assets/images/ep04/panel_03.png",
        "alt": "교수가 민서와 원형 테이블에 앉아 차분히 질문한다. 민서는 자신의 감정 변화부터 되짚는다.",
        "bubbles": [
          {
            "speaker": "교수",
            "text": "민서 씨는 그 말을 듣고 어땠어요?",
            "position": "top-left"
          },
          {
            "speaker": "민서",
            "text": "조금 진정됐어요. 제 상태를 다시 생각해 봤어요.",
            "position": "top-right"
          }
        ],
        "narration": "감성 지능에는 자신과 타인의 감정 인식·표현, 감정 조절, 감정 활용이 포함된다."
      },
      {
        "image": "./assets/images/ep04/panel_04.png",
        "alt": "교수가 모아 옆에 눈 모양, 번개, 갈림길 그림이 있는 카드를 늘어놓는다. 준호가 점등 반응을 복기한다.",
        "bubbles": [
          {
            "speaker": "교수",
            "text": "겉으로 보이는 행동, 빠른 반응, 상황을 해석하는 반응을 나눠 볼까요?",
            "position": "top-left"
          }
        ],
        "narration": "강의는 발현적 감정, 빠른 기본감정, 인지적 감정을 구분한다."
      },
      {
        "image": "./assets/images/ep04/panel_05.png",
        "alt": "소연과 민서 앞에 그려진 두 그림. 하나는 자기 상태를 알아차리는 얼굴, 하나는 몸과 생각 사이를 오가는 선이다.",
        "bubbles": [
          {
            "speaker": "소연",
            "text": "몸이 긴장하면 생각도 달라지고, 생각이 바뀌면 몸도 풀리죠.",
            "position": "top-left"
          }
        ],
        "narration": "나머지 두 요소는 감정 경험과 신체–정신 상호작용이다."
      },
      {
        "image": "./assets/images/ep04/panel_06.png",
        "alt": "노트북 화면에는 글자 대신 입력 점과 응답 파형이 있다. 민서는 노트북과 모아를 번갈아 보고 준호는 둘 사이의 입력과 출력을 짚어 준다.",
        "bubbles": [
          {
            "speaker": "민서",
            "text": "상황에 맞는 말이 달라지면, 느끼는 걸까?",
            "position": "top-left"
          },
          {
            "speaker": "준호",
            "text": "지금 확인한 건 어떤 입력에 어떤 답이 나왔는지야.",
            "position": "top-right"
          }
        ],
        "narration": "응답 변화는 관찰할 수 있다. 주관적 경험을 확인할 기준은 토론으로 남았다."
      },
      {
        "image": "./assets/images/ep04/panel_09.png",
        "alt": "계단을 올라온 민서가 숨을 고른다. 교수가 간단한 신체 신호 그림을 가리킨다.",
        "bubbles": [
          {
            "speaker": "교수",
            "text": "몸에서 올라오는 신호도 지금 내 상태를 판단하는 데 쓰이죠.",
            "position": "top-left"
          }
        ],
        "narration": "다마지오의 체화된 마음 관점은 신체 상태와 항상성 조절이 느낌·판단에 관여한다고 본다."
      },
      {
        "image": "./assets/images/ep04/panel_10.png",
        "alt": "소연이 모아의 반응을 입력 카드, 시험 기록, 멈춤 버튼으로 점검한다.",
        "bubbles": [
          {
            "speaker": "소연",
            "text": "답을 따라가기 전에 시험 기록을 보고, 필요하면 우리가 멈추자.",
            "position": "top-right"
          }
        ],
        "narration": "초지능 보충자료는 내부를 전부 알기 어려운 시스템도 시험·감사 가능성과 인간의 최종 통제로 다뤄야 한다고 제안한다."
      },
      {
        "image": "./assets/images/ep04/panel_07.png",
        "alt": "소연이 모아 옆의 전원 버튼을 손가락으로 가리킨다. 교수는 실습용 응답을 끄거나 점검하는 방법을 함께 적는다.",
        "bubbles": [
          {
            "speaker": "교수",
            "text": "내부를 다 알기 어려울 때도, 동작은 시험하고 멈출 수 있어야 해요.",
            "position": "top-left"
          }
        ],
        "narration": "어떤 입력에서 어떤 반응이 나오는지 확인할 수 있으면 사람의 통제가 쉬워진다."
      },
      {
        "image": "./assets/images/ep04/panel_08.png",
        "alt": "모아의 표시창을 보던 셋이 카메라 쪽으로 고개를 돌린다. 민서는 모아와 닮은 반쯤 감긴 눈으로 장난을 친다.",
        "bubbles": [
          {
            "speaker": "준호",
            "text": "내일은 카메라가 뭘 보는지 확인하자.",
            "position": "top-left"
          },
          {
            "speaker": "민서",
            "text": "이 얼굴부터 시험해 봐.",
            "position": "top-right"
          }
        ],
        "narration": "표정을 읽는 첫 실습에 세 사람이 참가하기로 했다."
      }
    ],
    "week": 7,
    "sources": [
      "7주차 강의자료_기계의 감정과 감정 시스템.pdf",
      "7주차_보충자료_The_Embodied_Mind.pdf",
      "7주차_보충자료_Navigating_Superintelligence.pdf"
    ]
  },
  {
    "id": "05",
    "title": "웃는 얼굴 실험",
    "keywords": [
      "FACS",
      "웹캠 실습"
    ],
    "summary": "웹캠이 포착한 얼굴 움직임과 민서가 말한 기분을 나란히 기록한다.",
    "status": "published",
    "thumbnail": "./assets/images/ep05/thumb.webp",
    "thumbnailFallback": "./assets/images/cover.webp",
    "panels": [
      {
        "image": "./assets/images/ep05/panel_01.png",
        "alt": "민서가 카메라 앞에서 입꼬리만 올려 보인다. 준호가 기록을 시작하기 전에 민서에게 촬영해도 되는지 확인한다.",
        "bubbles": [
          {
            "speaker": "준호",
            "text": "실습용으로 카메라 켜도 돼?",
            "position": "top-left"
          },
          {
            "speaker": "민서",
            "text": "응. 웃는 얼굴도 만들어 볼게.",
            "position": "top-right"
          }
        ],
        "narration": "민서는 화면에서 자기 얼굴을 먼저 확인했다."
      },
      {
        "image": "./assets/images/ep05/panel_02.png",
        "alt": "소연이 거울에 비친 민서의 입꼬리와 눈가를 가리킨다. 민서가 입에 힘을 주었다 풀어 본다.",
        "bubbles": [
          {
            "speaker": "소연",
            "text": "입꼬리는 올라갔는데 눈가는 거의 그대로야.",
            "position": "top-left"
          }
        ],
        "narration": "FACS는 관찰할 수 있는 얼굴 움직임을 행동단위(AU)로 기록한다."
      },
      {
        "image": "./assets/images/ep05/panel_03.png",
        "alt": "소연이 두 얼굴 도식을 나란히 펼친다. 한 장은 입꼬리 상승, 다른 한 장은 볼 상승을 작은 방향 표시로 보여 준다.",
        "bubbles": [
          {
            "speaker": "소연",
            "text": "이건 입꼬리, 이쪽은 볼의 움직임이야.",
            "position": "top-right"
          }
        ],
        "narration": "예를 들어 AU12는 입꼬리 상승, AU6은 볼 상승을 기록한다."
      },
      {
        "image": "./assets/images/ep05/panel_04.png",
        "alt": "준호의 손 너머로 웹캠 화면이 보인다. 얼굴 주변의 사각 테두리와 그 옆의 결과 표시가 각각 나타난다.",
        "bubbles": [
          {
            "speaker": "준호",
            "text": "먼저 웹캠 영상을 받아서, 모델이 얼굴 표정의 범주를 추정해.",
            "position": "top-left"
          }
        ],
        "narration": "실습 예제는 OpenCV로 웹캠 입력을 받고 DeepFace로 분석한다."
      },
      {
        "image": "./assets/images/ep05/panel_05.png",
        "alt": "민서가 눈은 반쯤 감은 채 미소를 만들고 화면 옆 표시등이 점등된다. 준호는 화면과 민서를 번갈아 본다.",
        "bubbles": [
          {
            "speaker": "준호",
            "text": "화면은 미소에 반응했어.",
            "position": "top-left"
          },
          {
            "speaker": "민서",
            "text": "난 지금 카메라 앞이라 긴장돼.",
            "position": "top-right"
          }
        ],
        "narration": "모델 출력과 참가자의 자기 보고를 함께 적었다."
      },
      {
        "image": "./assets/images/ep05/panel_06.png",
        "alt": "민서가 미소를 풀고 턱에 괴었던 손을 내린다. 소연은 노트의 두 칸에 얼굴 도형과 말소리 파형을 각각 그린다.",
        "bubbles": [
          {
            "speaker": "소연",
            "text": "왼쪽은 보인 움직임, 오른쪽은 민서가 말한 기분.",
            "position": "top-left"
          }
        ],
        "narration": "관찰 기록과 경험을 구별하면 결과를 설명하기 쉬워진다."
      },
      {
        "image": "./assets/images/ep05/panel_09.png",
        "alt": "준호와 소연이 이미지 자료를 표, 숫자 배열, 그래프로 옮기기 위해 도구 카드를 펼친다.",
        "bubbles": [
          {
            "speaker": "준호",
            "text": "얼굴 영상은 OpenCV, 이미지 배열은 NumPy로 살펴보자.",
            "position": "top-left"
          }
        ],
        "narration": "Pandas로 표를 정리하고, Matplotlib으로 분포나 실험 결과를 시각화할 수 있다."
      },
      {
        "image": "./assets/images/ep05/panel_10.png",
        "alt": "훈련용과 시험용 사진 카드가 다른 쟁반에 놓인다. 민서는 같은 사람이 양쪽에 섞이지 않았는지 점검한다.",
        "bubbles": [
          {
            "speaker": "민서",
            "text": "이미 연습한 얼굴만으론 새 입력에서 잘 되는지 모르잖아.",
            "position": "top-right"
          }
        ],
        "narration": "TensorFlow·Keras는 신경망을 구성·학습하는 데, scikit-learn은 데이터 분할과 평가에도 활용된다."
      },
      {
        "image": "./assets/images/ep05/panel_07.png",
        "alt": "준호가 같은 표정으로 고개만 돌려 보려 카메라 위치를 확인한다. 소연이 책상 스탠드 빛이 한쪽으로 들어오는 것을 가리킨다.",
        "bubbles": [
          {
            "speaker": "준호",
            "text": "고개만 돌려도 결과가 흔들리네.",
            "position": "top-left"
          },
          {
            "speaker": "소연",
            "text": "다음엔 조명도 한 번 바꿔 보자.",
            "position": "top-right"
          }
        ],
        "narration": "화면에 잡히는 얼굴은 자세와 조명의 영향을 받는다."
      },
      {
        "image": "./assets/images/ep05/panel_08.png",
        "alt": "소연이 스탠드를 끄고 민서가 카메라에서 물러난다. 준호는 조명 위치를 바닥 표시에 맞춰 놓는다.",
        "bubbles": [],
        "narration": "다음 실습에서는 조건을 하나씩 바꿔 보기로 했다."
      }
    ],
    "week": 9,
    "sources": [
      "9주차 감성컴퓨팅 강의자료_FACS.pdf",
      "9주차 감성컴퓨팅 강의자료_머신러닝 PDF.pdf",
      "9주차 감성컴퓨팅 강의자료_얼굴표정 실습.pdf"
    ]
  },
  {
    "id": "06",
    "title": "조명 하나 바꿨을 뿐인데",
    "keywords": [
      "OpenCV",
      "CNN 분류"
    ],
    "summary": "표정 분류가 흔들리자 준호는 카메라 입력부터 다시 살펴본다.",
    "status": "published",
    "thumbnail": "./assets/images/ep06/thumb.webp",
    "thumbnailFallback": "./assets/images/cover.webp",
    "panels": [
      {
        "image": "./assets/images/ep06/panel_01.png",
        "alt": "준호가 어두워진 창가 화면을 들여다본다. 민서는 의자 위치와 고개 방향을 유지하고, 미리 정한 자리에서 스탠드만 꺼져 있다.",
        "bubbles": [
          {
            "speaker": "준호",
            "text": "잠깐. 얼굴은 제대로 잡혔어?",
            "position": "top-left"
          }
        ],
        "narration": "조명 하나를 바꿨더니 표정 결과가 흔들렸다."
      },
      {
        "image": "./assets/images/ep06/panel_02.png",
        "alt": "준호가 노트북을 돌려 보여 준다. 같은 얼굴 영상에서도 한 프레임에는 테두리가 있고 다른 프레임에는 테두리가 빠져 있다.",
        "bubbles": [
          {
            "speaker": "준호",
            "text": "여기선 얼굴 테두리부터 사라져.",
            "position": "top-left"
          },
          {
            "speaker": "소연",
            "text": "그럼 표정 분류 전에 이미 놓친 거네.",
            "position": "top-right"
          }
        ],
        "narration": "얼굴 검출은 표정을 분류할 영역을 찾는 단계다."
      },
      {
        "image": "./assets/images/ep06/panel_03.png",
        "alt": "준호가 실습 입력을 세 개의 작은 미리보기로 확인한다. 원본의 얼굴 부분만 자른 영상과 같은 크기로 맞춘 회색 얼굴 영상이 뒤따른다.",
        "bubbles": [
          {
            "speaker": "준호",
            "text": "얼굴이 잡힌 프레임만 잘라서 같은 크기로 맞추자.",
            "position": "top-left"
          }
        ],
        "narration": "강의 실습은 Haar Cascade를 검출 예로, 크기 조정 등을 전처리 예로 살핀다."
      },
      {
        "image": "./assets/images/ep06/panel_04.png",
        "alt": "교수가 가려진 창문을 배경으로 손가락 두 개를 들어 검출과 분류를 구분한다. 화면에는 얼굴 도형과 후보 막대가 나란히 있다.",
        "bubbles": [
          {
            "speaker": "교수",
            "text": "이제 얼굴을 놓친 경우와, 얼굴은 잡혔는데 분류가 달라진 경우를 따로 볼 수 있겠죠.",
            "position": "top-left"
          }
        ],
        "narration": "CNN은 전처리된 얼굴 영상에서 학습한 표정 범주를 추정한다."
      },
      {
        "image": "./assets/images/ep06/panel_05.png",
        "alt": "민서가 같은 표시 위치에서 정면을 보고, 준호가 스탠드만 켠다. 소연은 카메라와 의자 위치가 바뀌지 않았는지 확인한다.",
        "bubbles": [
          {
            "speaker": "준호",
            "text": "이번엔 자리와 표정은 그대로. 불만 켤게.",
            "position": "top-left"
          },
          {
            "speaker": "소연",
            "text": "밝을 때와 어두울 때, 각각 몇 프레임을 확인하자.",
            "position": "top-right"
          }
        ],
        "narration": "조건 하나만 바꿔야 어떤 변화가 결과에 영향을 줬는지 살피기 쉽다."
      },
      {
        "image": "./assets/images/ep06/panel_06.png",
        "alt": "소연과 준호가 밝고 어두운 미리보기의 두 줄을 비교한다. 위는 얼굴 테두리, 아래는 색 막대 패턴이다.",
        "bubbles": [
          {
            "speaker": "소연",
            "text": "밝을 땐 얼굴이 자주 잡혀. 그래도 분류는 가끔 바뀌네.",
            "position": "top-left"
          }
        ],
        "narration": "이 장면의 관찰은 이 카메라와 조명에서 얻은 결과다."
      },
      {
        "image": "./assets/images/ep06/panel_07.png",
        "alt": "민서가 화면의 한 결과를 바로 받아 적으려다 멈춘다. 소연은 결과가 불안정한 프레임을 옆에 붙여 비교한다.",
        "bubbles": [
          {
            "speaker": "민서",
            "text": "이 프레임은 결과가 나와도 애매하네.",
            "position": "top-left"
          },
          {
            "speaker": "소연",
            "text": "확인이 더 필요하다고 적자.",
            "position": "top-right"
          }
        ],
        "narration": "한 프레임의 예측만으로 사람의 감정 상태를 단정하기 어렵다."
      },
      {
        "image": "./assets/images/ep06/panel_08.png",
        "alt": "모니터를 끄고 민서가 옆의 휴대폰을 든다. 소연과 준호가 화면을 보려고 다가오고, 화면에서는 글자 없는 빈 메시지 카드만 보인다.",
        "bubbles": [
          {
            "speaker": "민서",
            "text": "얼굴이 없으면 어떨까? 이 채팅만 보고 알 수 있어?",
            "position": "top-right"
          }
        ],
        "narration": "다음 실습의 입력은 얼굴 대신 한글 문장이었다."
      }
    ],
    "week": 10,
    "sources": [
      "10주차 강의자료_파이썬을 이용한 얼굴 표정 분석.pdf"
    ]
  },
  {
    "id": "07",
    "title": "‘안’ 한 글자",
    "keywords": [
      "Bag-of-Words",
      "TF-IDF"
    ],
    "summary": "한 글자 때문에 뜻이 바뀐 문장을 모델은 어떻게 읽을까?",
    "status": "published",
    "thumbnail": "./assets/images/ep07/thumb.webp",
    "thumbnailFallback": "./assets/images/cover.webp",
    "panels": [
      {
        "image": "./assets/images/ep07/panel_01.png",
        "alt": "실습 시작. 소연이 두 문장 테스트 카드를 노트북 앞에 나란히 얹는다. 화면의 두 결과 막대는 같은 쪽이다.",
        "bubbles": [
          {
            "speaker": "소연",
            "text": "“좋아”와 “안 좋아”가 같은 칸에 들어갔네.",
            "position": "top-left"
          }
        ],
        "narration": "이번 실습의 목표는 한글 문장의 긍정·부정을 분류하는 것이다."
      },
      {
        "image": "./assets/images/ep07/panel_02.png",
        "alt": "준호가 문장 두 개를 종이 조각으로 토큰화하는 동작을 보여 준다. 한 문장은 조각 하나, 다른 문장은 조각 두 개다.",
        "bubbles": [
          {
            "speaker": "준호",
            "text": "먼저 문장을 단어 단위로 나누고, 남은 단어의 수를 세.",
            "position": "top-left"
          }
        ],
        "narration": "Bag-of-Words는 단어의 등장 정보를 특징으로 쓰며, 기본 표현에서는 순서를 담지 않는다."
      },
      {
        "image": "./assets/images/ep07/panel_03.png",
        "alt": "소연이 단어 목록을 가리키고 준호는 두 문장의 작은 칸이 모두 비어 있는 걸 확인한다.",
        "bubbles": [
          {
            "speaker": "준호",
            "text": "이 설정에선 두 글자 이상만 남아.",
            "position": "top-left"
          },
          {
            "speaker": "소연",
            "text": "그래서 한 글자인 ‘안’이 빠졌구나.",
            "position": "top-right"
          }
        ],
        "narration": "실습 설정의 토큰 규칙을 확인하자 두 입력이 같은 특징으로 바뀐 이유가 보였다."
      },
      {
        "image": "./assets/images/ep07/panel_04.png",
        "alt": "소연이 한 글자도 남기는 규칙으로 바꿔 두 조각짜리 입력을 다시 넣는다. 민서는 화면에 새로 생긴 특징 칸을 본다.",
        "bubbles": [
          {
            "speaker": "소연",
            "text": "한 글자도 남겨서 다시 비교해 보자.",
            "position": "top-left"
          },
          {
            "speaker": "민서",
            "text": "이번엔 두 문장이 다른 입력이 됐어.",
            "position": "top-right"
          }
        ],
        "narration": "토큰 설정을 바꾸면 모델이 보는 특징이 달라진다."
      },
      {
        "image": "./assets/images/ep07/panel_05.png",
        "alt": "준호가 단어 빈도 막대와 문서 전체에서의 희소성을 반영한 막대를 비교한다. 화면에는 글자 없는 막대와 작은 색 점만 보인다.",
        "bubbles": [
          {
            "speaker": "준호",
            "text": "단어를 세는 방법도 있고, 여러 문서에 흔한 단어의 비중을 줄이는 방법도 있어.",
            "position": "top-left"
          }
        ],
        "narration": "CountVectorizer는 빈도를, TF-IDF는 문서 내 빈도와 문서 집합에서의 희소성을 반영한다."
      },
      {
        "image": "./assets/images/ep07/panel_06.png",
        "alt": "민서가 ‘안’이 남아도 어순에 따라 의미가 달라지는 문장을 두 장 내민다. 소연은 예문을 늘리고 준호는 기존 테스트를 다시 돌린다.",
        "bubbles": [
          {
            "speaker": "소연",
            "text": "‘좋지 않다’랑 ‘나쁘지 않다’도 따로 보자.",
            "position": "top-left"
          },
          {
            "speaker": "민서",
            "text": "같은 부정 표현이어도 뜻이 달라.",
            "position": "top-right"
          }
        ],
        "narration": "단어를 더 남겨도 부정의 대상이나 문맥은 별도로 살펴야 한다."
      },
      {
        "image": "./assets/images/ep07/panel_07.png",
        "alt": "세 사람이 실습에 넣을 문장을 추리며 개인 채팅 대신 새 예문을 적은 카드 묶음을 가운데 놓는다. 소연은 휴대폰을 뒤집어 놓는다.",
        "bubbles": [
          {
            "speaker": "소연",
            "text": "우리 채팅 대신, 실습용 문장을 새로 쓰자.",
            "position": "top-left"
          }
        ],
        "narration": "이제 팀은 성능만큼 어떤 데이터를 써도 되는지 고민하기 시작했다."
      }
    ],
    "week": 11,
    "sources": [
      "11주차 강의자료_한글 텍스트 감정분석.pdf"
    ]
  },
  {
    "id": "08",
    "title": "켜기 전에 물어보기",
    "keywords": [
      "인간 중심 AI",
      "사용자 통제"
    ],
    "summary": "팀은 녹음 시작과 중지, 분석 요청을 사용자가 직접 선택하도록 데모를 바꾼다.",
    "status": "published",
    "thumbnail": "./assets/images/ep08/thumb.webp",
    "thumbnailFallback": "./assets/images/cover.webp",
    "panels": [
      {
        "image": "./assets/images/ep08/panel_01.png",
        "alt": "시연 초안 화면 앞. 소연이 마이크를 가리키고 준호는 입력 장치가 연결된 걸 확인한다. 민서는 아직 녹음 여부를 알 수 없어 망설인다.",
        "bubbles": [
          {
            "speaker": "소연",
            "text": "버튼을 누르면 언제부터 녹음되는지 보여 주자.",
            "position": "top-right"
          }
        ],
        "narration": "장치를 연결했다는 사실만으로 방문자가 녹음 상태를 알 수는 없다."
      },
      {
        "image": "./assets/images/ep08/panel_02.png",
        "alt": "교수가 수업 토론에서 사용자와 장치를 그린 두 그림 중 사용자 쪽에 조작판 모형을 놓는다. 소연은 그 배치를 기록한다.",
        "bubbles": [
          {
            "speaker": "교수",
            "text": "이 기능을 쓰는 사람이 결정할 수 있는 건 뭘까요?",
            "position": "top-left"
          }
        ],
        "narration": "페이페이 리의 인간 중심 AI 논의는 사람의 존엄성과 선택에 초점을 둔다."
      },
      {
        "image": "./assets/images/ep08/panel_08.png",
        "alt": "소연과 준호가 페이페이 리 강의 뒤, 학습에 들어간 여러 이미지 카드와 새 상황 카드를 비교한다.",
        "bubbles": [
          {
            "speaker": "소연",
            "text": "ImageNet처럼 예시가 많아도, 우리 교실에서 잘 되는지는 따로 시험해야겠죠?",
            "position": "top-right"
          }
        ],
        "narration": "컴퓨터 비전의 발전에는 대규모 학습 자료가 기여했다. 실제 적용에서는 대상 환경과 사용자에 맞는 검증이 필요하다."
      },
      {
        "image": "./assets/images/ep08/panel_03.png",
        "alt": "민서가 처음 써 보는 학생 역할을 맡는다. 준호가 손을 떼고 기다리는 사이, 민서는 녹음 시작 버튼과 상태 표시가 있는 새 시안을 본다.",
        "bubbles": [
          {
            "speaker": "민서",
            "text": "내가 이걸 눌러야 시작되는 거지?",
            "position": "top-right"
          }
        ],
        "narration": "녹음 전에는 무엇을 수집하는지 알려 주고, 시작 시점은 참가자가 선택한다."
      },
      {
        "image": "./assets/images/ep08/panel_04.png",
        "alt": "소연이 시작·중지·분석을 의미하는 세 개의 종이 버튼을 노트북 아래 펼친다. 준호가 녹음과 분석 요청 사이에 간격을 둔다.",
        "bubbles": [
          {
            "speaker": "소연",
            "text": "녹음은 여기까지. 분석은 들은 뒤 따로 선택하자.",
            "position": "top-left"
          },
          {
            "speaker": "준호",
            "text": "외부 분석으로 보낼 때도 화면에 알리고.",
            "position": "top-right"
          }
        ],
        "narration": "브라우저에서 듣는 단계와 외부 AI 분석을 요청하는 단계는 따로 설계했다."
      },
      {
        "image": "./assets/images/ep08/panel_05.png",
        "alt": "민서가 정지 버튼을 누르자 불이 꺼진다. 소연은 색 표시 외의 상태 안내가 들어갈 자리를 검토한다.",
        "bubbles": [
          {
            "speaker": "소연",
            "text": "색만 보면 헷갈릴 수 있어. 녹음이 멈췄다고도 써 두자.",
            "position": "top-left"
          },
          {
            "speaker": "민서",
            "text": "지금은 꺼진 게 확실하네.",
            "position": "top-right"
          }
        ],
        "narration": "상태를 색과 문구로 함께 전달하면 더 많은 사람이 확인할 수 있다."
      },
      {
        "image": "./assets/images/ep08/panel_06.png",
        "alt": "소연이 직접 녹음하지 않고 준비한 예시로 실습을 보겠다고 한다. 준호는 예시 재생을 켜고 민서는 자신의 녹음을 지울지 선택한다.",
        "bubbles": [
          {
            "speaker": "소연",
            "text": "나는 예시로 볼게. 내 목소리는 넣지 않아도 되지?",
            "position": "top-left"
          },
          {
            "speaker": "민서",
            "text": "내 연습 녹음은 지울래.",
            "position": "top-right"
          }
        ],
        "narration": "참여 방식과 녹음 보관 여부를 참가자가 고를 수 있게 했다."
      },
      {
        "image": "./assets/images/ep08/panel_07.png",
        "alt": "세 사람이 짧은 예시 오디오와 배경음을 두 트랙으로 준비한다. 모아가 올려진 발표용 탁자를 향해 마이크 선이 이어진다.",
        "bubbles": [
          {
            "speaker": "준호",
            "text": "발표에서는 우리가 만든 예시만 틀자.",
            "position": "top-left"
          },
          {
            "speaker": "소연",
            "text": "그래. 듣는 조건도 직접 바꿔 보자.",
            "position": "top-right"
          }
        ],
        "narration": "발표용 데모에는 팀이 동의해 준비한 녹음과 배경음을 사용한다."
      }
    ],
    "week": 12,
    "sources": [
      "12주차 강의자료_인간 중심 AI의 미래.pdf"
    ]
  },
  {
    "id": "09",
    "title": "파형 너머의 목소리",
    "keywords": [
      "Web Audio API",
      "오디오 분석"
    ],
    "summary": "같은 대사에 서로 다른 배경음을 얹자 발표 화면의 해석이 바뀐다.",
    "status": "published",
    "thumbnail": "./assets/images/ep09/thumb.webp",
    "thumbnailFallback": "./assets/images/cover.webp",
    "panels": [
      {
        "image": "./assets/images/ep09/panel_01.png",
        "alt": "팀이 기말 발표 데모를 시작한다. 준호가 같은 목소리 트랙을 고정하고 조용한 배경과 소음이 있는 배경을 준비한다.",
        "bubbles": [
          {
            "speaker": "준호",
            "text": "목소리는 그대로 두고 배경음만 바꿔 볼게요.",
            "position": "top-left"
          }
        ],
        "narration": "두 재생 조건에서 같은 목소리 파일을 사용했다."
      },
      {
        "image": "./assets/images/ep09/panel_02.png",
        "alt": "민서가 녹음에 동의하고 마이크 앞에서 짧게 말하는 리허설 장면. 소연이 녹음 시작을 확인한다.",
        "bubbles": [
          {
            "speaker": "소연",
            "text": "준비되면 네가 시작 눌러 줘.",
            "position": "top-left"
          },
          {
            "speaker": "민서",
            "text": "괜찮아. 계속해도 돼.",
            "position": "top-right"
          }
        ],
        "narration": "발표에 앞서, 민서는 예시를 직접 녹음하고 발표에 쓰는 데 동의했다."
      },
      {
        "image": "./assets/images/ep09/panel_03.png",
        "alt": "준호의 노트북에 입력 파형이 그려진다. 뒤쪽 스크린에도 중앙에 간단한 파형만 크게 비친다.",
        "bubbles": [
          {
            "speaker": "준호",
            "text": "브라우저에서 소리를 받아 파형으로 그렸습니다.",
            "position": "top-left"
          }
        ],
        "narration": "Web Audio API로 오디오 데이터를 다루고 Canvas로 파형을 표시한다."
      },
      {
        "image": "./assets/images/ep09/panel_09.png",
        "alt": "준호가 마이크 앞에서 화면의 위쪽 파형과 아래쪽 저장·분석 경로를 분리해 설명한다.",
        "bubbles": [
          {
            "speaker": "준호",
            "text": "화면 파형을 그리는 동안, 녹음은 따로 모아서 파일로 만들어요.",
            "position": "top-left"
          }
        ],
        "narration": "실시간 시각화는 AnalyserNode를, 녹음 파일은 MediaRecorder로 모은 Blob을 활용한다. React 예제는 다시 그릴 값과 장치 참조를 나눈다."
      },
      {
        "image": "./assets/images/ep09/panel_04.png",
        "alt": "소연이 첫 번째 배경 트랙을 재생한다. 목소리 위의 낮고 잔잔한 파형과 결과를 뜻하는 소박한 색 막대가 화면에 나타난다.",
        "bubbles": [
          {
            "speaker": "소연",
            "text": "첫 번째는 배경이 조용합니다. 목소리가 또렷이 들리죠.",
            "position": "top-right"
          }
        ],
        "narration": "여러 트랙을 나눠 보면 음성 외에 어떤 소리가 들어갔는지 확인하기 쉽다."
      },
      {
        "image": "./assets/images/ep09/panel_05.png",
        "alt": "두 번째 배경에서 소음 파형이 커진다. 음성 파형 모양은 그대로이고 준호와 소연은 달라진 결과 표시를 본다.",
        "bubbles": [
          {
            "speaker": "준호",
            "text": "이번엔 배경에만 소음을 더했습니다.",
            "position": "top-left"
          },
          {
            "speaker": "소연",
            "text": "분석 결과는 더 긴장한 말처럼 읽혔어요.",
            "position": "top-right"
          }
        ],
        "narration": "이 장면의 결과는 데모에서 나온 해석 예시다. 배경 소리도 오디오 모델의 판단에 영향을 줄 수 있다."
      },
      {
        "image": "./assets/images/ep09/panel_06.png",
        "alt": "소연이 두 파형 결과를 나란히 유지한 채 민서에게 상황을 묻는다. 민서는 화면을 뒤로하고 청중을 바라본다.",
        "bubbles": [
          {
            "speaker": "소연",
            "text": "녹음할 때는 어떤 상황이었어?",
            "position": "top-left"
          },
          {
            "speaker": "민서",
            "text": "연습을 더 해도 된다는 뜻이었어. 조금 조급하긴 했고.",
            "position": "top-right"
          }
        ],
        "narration": "같은 사람의 경험에도 여러 감정과 의도가 함께 있을 수 있다."
      },
      {
        "image": "./assets/images/ep09/panel_07.png",
        "alt": "교수가 질문하자 준호가 화면에서 입력, 파형, 분석 결과의 위치를 차례대로 가리킨다. 소연은 결과 카드 위치를 한 칸 아래로 내린다.",
        "bubbles": [
          {
            "speaker": "교수",
            "text": "시연에서 확인한 건 어디까지인가요?",
            "position": "top-left"
          },
          {
            "speaker": "준호",
            "text": "입력이 달라지면 해석이 달라질 수 있다는 점입니다.",
            "position": "top-right"
          }
        ],
        "narration": "강의 예제는 React로 화면 상태를 관리하고 Gemini 멀티모달 API로 오디오를 분석한다."
      },
      {
        "image": "./assets/images/ep09/panel_08.png",
        "alt": "발표가 끝나고 모아의 상태등을 끈다. 셋은 청중이 떠난 강의실에서 두 파형을 다시 본다.",
        "bubbles": [
          {
            "speaker": "준호",
            "text": "다음엔 결과 옆에 어떤 소리가 들렸는지도 보여 주자.",
            "position": "top-left"
          },
          {
            "speaker": "민서",
            "text": "그리고 어떤 상황이었는지도 물어봐 줘.",
            "position": "top-right"
          }
        ],
        "narration": "팀은 분석 화면에 사람이 설명할 자리를 남겼다."
      }
    ],
    "week": 13,
    "sources": [
      "13주차 멀티트랙 사운드 감정 분석기.pdf",
      "13주차 Sound_Code_Insight.pdf"
    ]
  },
  {
    "id": "10",
    "title": "다시, 괜찮아?",
    "keywords": [
      "AI와 공감",
      "감성컴퓨팅의 미래"
    ],
    "summary": "종강 날, 세 학생은 개강 첫날의 대화에 새로운 질문을 보탠다.",
    "status": "published",
    "thumbnail": "./assets/images/ep10/thumb.webp",
    "thumbnailFallback": "./assets/images/cover.webp",
    "panels": [
      {
        "image": "./assets/images/ep10/panel_01.png",
        "alt": "종강 강의실. 토론을 시작하는 교수 옆에는 아무 장면도 없는 밝은 화면이 있고 셋은 첫날과 같은 창가 줄에 앉는다.",
        "bubbles": [
          {
            "speaker": "교수",
            "text": "영화 속 AI의 말에 위로받았다면, 그 관계를 어떻게 설명할까요?",
            "position": "top-left"
          }
        ],
        "narration": "〈Her〉를 보고, 기술이 사람과 맺는 관계를 토론했다."
      },
      {
        "image": "./assets/images/ep10/panel_02.png",
        "alt": "민서가 작게 웃으며 지난 위로 실습을 떠올린다. 소연은 그 말을 듣고 한 박자 기다린다.",
        "bubbles": [
          {
            "speaker": "민서",
            "text": "나는 모아의 말에도 잠깐 마음이 편했어.",
            "position": "top-left"
          },
          {
            "speaker": "소연",
            "text": "그 순간 네가 위로받은 건 네가 가장 잘 알지.",
            "position": "top-right"
          }
        ],
        "narration": "사람이 느낀 위로와 기계의 주관적 경험은 서로 다른 질문을 남긴다."
      },
      {
        "image": "./assets/images/ep10/panel_03.png",
        "alt": "준호가 얼굴·문장·파형 도형이 붙은 지난 실습 카드를 펼친다. 소연은 마지막 빈 카드를 가운데 놓고 교수는 그 위의 여백을 바라본다.",
        "bubbles": [
          {
            "speaker": "준호",
            "text": "모아가 읽을 수 있는 단서는 늘었어.",
            "position": "top-left"
          },
          {
            "speaker": "소연",
            "text": "그래도 우리가 더 물어봐야 할 때가 있지.",
            "position": "top-right"
          }
        ],
        "narration": "표정, 텍스트, 음성은 각기 다른 단서를 준다."
      },
      {
        "image": "./assets/images/ep10/panel_04.png",
        "alt": "세 사람은 교실 탁자에서 다음 응용을 상상한다. 새 도형 카드에는 책과 쉬어 가는 의자, 손잡이 달린 문 그림이 있다.",
        "bubbles": [
          {
            "speaker": "준호",
            "text": "학습 앱이 원할 때 쉬는 방법을 제안하면 좋겠어.",
            "position": "top-left"
          },
          {
            "speaker": "소연",
            "text": "도움을 받을지 말지는 사용자가 고르게 하자.",
            "position": "top-right"
          }
        ],
        "narration": "교육·돌봄·접근성에서 출발할 다음 질문은 “어떤 도움이 필요한가?”다."
      },
      {
        "image": "./assets/images/ep10/panel_05.png",
        "alt": "교수가 학생들 앞에 서서 수업을 마무리한다. 학생들은 노트와 카메라를 정리하다가 손을 멈추고 듣는다.",
        "bubbles": [
          {
            "speaker": "교수",
            "text": "한 학기 수고했습니다. 여러분이 만든 기술이, 누군가의 이야기를 더 잘 들을 수 있게 하길 바랍니다.",
            "position": "top-left"
          }
        ],
        "narration": "기술을 돌아본 날, 팀은 자신들이 듣는 방식도 달라졌다는 걸 알았다."
      },
      {
        "image": "./assets/images/ep10/panel_06.png",
        "alt": "첫 컷과 같은 통로 눈높이. 준호가 의자를 창가에 밀어 넣고 소연은 책을 챙긴다. 모아는 조용히 꺼져 있고 민서는 멈춰 선 준호를 바라본다.",
        "bubbles": [
          {
            "speaker": "민서",
            "text": "괜찮아, 아니면 잠깐 쉬었다 할까?",
            "position": "top-right"
          }
        ],
        "narration": "첫날과 같은 창가 자리였다."
      },
      {
        "image": "./assets/images/ep10/panel_07.png",
        "alt": "민서가 고개를 살짝 기울이고 대답을 기다린다. 준호는 금방 답하지 않고 책상 위에 손을 내려놓고 어깨 힘을 푼다.",
        "bubbles": [
          {
            "speaker": "준호",
            "text": "오늘은 잠깐 쉬었다 가고 싶어.",
            "position": "top-left"
          },
          {
            "speaker": "민서",
            "text": "좋아. 여기 좀 더 앉아 있자.",
            "position": "top-right"
          }
        ],
        "narration": "이번에는 대답할 시간이 있었다."
      },
      {
        "image": "./assets/images/ep10/panel_08.png",
        "alt": "종강 마지막 컷. 첫날과 같은 자리에서 소연도 가방을 내려놓고 셋이 잠깐 말없이 창밖을 본다. 구겨졌던 노트가 책상 위에 펴져 있다.",
        "bubbles": [],
        "narration": "한 학기 동안 배운 기술을 가지고, 이제 다른 사람의 이야기를 듣는 연습을 계속한다."
      }
    ],
    "week": 14,
    "sources": [
      "14주차 영화 Her와 미래 감성컴퓨팅.pdf"
    ]
  }
];
