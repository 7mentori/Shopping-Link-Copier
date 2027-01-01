<h1 align="center"><img src="../icons/icon48.png" width="34" alt=""> Shopping Link Copier</h1>

[繁體中文](../README.md) · [English](README.en.md) · [简体中文](README.zh_CN.md) · [日本語](README.ja.md) · **한국어** · [Français](README.fr.md) · [Español](README.es.md)

대만 쇼핑몰 10곳에서 클릭 한 번으로 상품명과 정리된 링크를 복사해 메모나 채팅에 붙여 넣으세요.

**[사전 출시 버전 다운로드 · v1.0.1 ZIP](https://github.com/7mentori/Shopping-Link-Copier/releases/download/v1.0.1/Shopping-Link-Copier-v1.0.1.zip)**　·　[최신 안정 버전](https://github.com/7mentori/Shopping-Link-Copier/releases/latest)　·　[변경 기록](../CHANGELOG.md)　·　[MIT](../LICENSE)

![TRPLUS 상품 페이지 오른쪽에 있는 복사 버튼과 한국어 복사 완료 알림](images/ko/copy.png)

### 붙여넣기 결과

위 상품 링크에서 `?utm_source=readme`는 제거되고 상품 번호 `014384440`은 그대로 유지됩니다.

```text
[特力屋] 泰國DKW 提把收納籃 沉穩灰 L
https://www.trplus.com.tw/p/014384440
```

## Chrome 102+에 설치하기

1. 위의 사전 출시 버전 ZIP 파일을 다운로드하고 계속 사용할 폴더에 압축을 풉니다.
2. Chrome에서 `chrome://extensions`를 열고 **개발자 모드**를 켭니다.
3. **압축해제된 확장 프로그램을 로드합니다**를 클릭하고 `manifest.json`이 바로 들어 있는 폴더를 선택합니다. 이미 열어 둔 상품 페이지를 새로고침합니다.

## 복사 및 버튼 이동

상품 상세 페이지에서 오른쪽 **플로팅 버튼**이나 Chrome 툴바의 **확장 프로그램 아이콘**을 클릭한 다음 메모나 메시지에 붙여 넣습니다. 확장 프로그램 메뉴에서 아이콘을 고정할 수 있습니다.

버튼을 드래그하면 위치가 자동으로 저장됩니다. 아래 예에서는 상품명 옆으로 옮겼습니다.

![상품명과 하트 아이콘 사이로 이동한 복사 버튼](images/zh_TW/position.png)

## 복사 형식 설정

Chrome 확장 프로그램 메뉴에서 이 확장 프로그램의 **옵션**을 엽니다. 변경 사항은 자동으로 저장됩니다.

| 설정 | 기본값 | 기능 |
| --- | --- | --- |
| 플로팅 버튼 | 켜짐 | 버튼을 숨기거나 위치를 초기화합니다. 숨겨도 툴바에서 복사할 수 있습니다. |
| 쇼핑몰 이름 | 켜짐 | 상품명 앞에 대괄호로 묶은 쇼핑몰 이름을 붙입니다. |
| URL 뒤의 빈 줄 | 켜짐 | 여러 상품을 구분할 수 있도록 URL 뒤에 줄바꿈을 두 번 추가합니다. |
| 완료 알림 | 2초 | 알림을 끄거나 1초, 2초, 3초, 5초 중에서 선택합니다. |
| 지원 사이트 | 모두 켜짐 | 사이트별로 설정합니다. 끈 사이트에서는 두 복사 방법 모두 사용할 수 없습니다. |

<details>
<summary>전체 설정 화면 보기</summary>

![복사 형식 미리보기와 쇼핑몰 10곳의 개별 스위치가 표시된 한국어 설정 화면](images/ko/settings.png)

</details>

## 지원 사이트

PChome 24h · momo · Shopee Taiwan · Yahoo Shopping Taiwan · Books.com.tw<br>
Eslite Online · ETMall · Coupang Taiwan · TRPLUS · Ruten

Chrome 언어에 따라 한국어, 중국어 번체 및 간체, 영어, 일본어, 프랑스어, 스페인어를 지원하며 그 외에는 영어로 표시됩니다. 상품명은 원문 그대로 복사됩니다.

## 개인정보 및 제한 사항

상품 정보는 브라우저에서 처리하고 설정은 기기에 저장합니다. 확장 프로그램은 상품 정보를 외부 서비스로 보내지 않으며 클립보드 쓰기 권한만 요청합니다.

검색 결과나 카테고리 페이지는 지원하지 않습니다. 버튼이 보이지 않으면 사이트와 버튼 설정을 확인하고 페이지가 로드될 때까지 기다리세요. 사이트 개편, 로그인 및 인증 화면은 상품 인식에 영향을 줄 수 있습니다. 특정 색상이나 크기를 공유하려면 정리된 링크를 다시 열어 확인하세요.

## 개발 및 테스트

빌드 없이 소스를 바로 로드할 수 있습니다. 저장소 루트에서 Node.js로 다음 명령을 실행하세요. 자동 테스트는 페이지와 Chrome API를 모의 실행합니다. 실제 사이트의 확인 절차는 다음 문서를 참조하세요. [테스트 계획](../TEST_PLAN.md)

```bash
node --test tests/test-*.js
```
