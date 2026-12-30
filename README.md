# 논문 플래너

논문을 읽은 시간과 배운 것을 적고, 달력에 읽기 계획을 세우고, 원본 PDF까지 정리하는 웹앱이에요.

**여는 곳: https://kimju7567.github.io/paper-planner/**

- 논문, 기록, PDF는 쓰는 사람의 브라우저에만 저장돼요. 이 저장소나 다른 사람에게 보내지 않아요.
- 논문을 추가할 때만 제목이나 DOI를 OpenAlex(안 되면 Crossref)로 보내 저널, 저자, 연도, 키워드를 찾아와요.
- 컴퓨터의 Chrome이나 Edge에서는 내 PC 폴더와 연결할 수 있어요. 기록도 그 폴더에 함께 저장되니 연결해 두는 게 안전해요.

## 고치는 방법

`src/`를 고친 뒤 `python3 src/build.py`를 실행하면 `docs/`가 새로 만들어져요. `main`에 올리면 웹앱이 바뀌어요.

글꼴은 네이버 나눔스퀘어라운드이고 SIL Open Font License 1.1을 따라요(`src/fonts/OFL.txt`).
