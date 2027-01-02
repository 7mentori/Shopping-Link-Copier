<p align="center">
  <a href="../README.md">English</a> · <a href="../README.zh-TW.md">繁體中文</a> · <a href="README.zh_CN.md">简体中文</a> · <a href="README.ja.md">日本語</a> · <strong>한국어</strong> · <a href="README.fr.md">Français</a> · <a href="README.es.md">Español</a>
</p>

<p align="center">
  <img src="../icons/icon128.png" width="72" alt="Shopping Link Copier 로고">
</p>

<h1 align="center">Shopping Link Copier</h1>

<p align="center">
  대만 쇼핑몰 10곳에서 상품명과 정리된 링크를 한 번에 복사해 채팅이나 쇼핑 목록, 가격 비교 메모에 붙여 넣으세요.
</p>

<p align="center">
  <a href="https://github.com/7mentori/Shopping-Link-Copier/releases/latest"><img src="https://img.shields.io/github/v/release/7mentori/Shopping-Link-Copier?label=stable&amp;color=16765A" alt="최신 안정 버전"></a>
  <a href="https://github.com/7mentori/Shopping-Link-Copier/releases"><img src="https://img.shields.io/github/v/release/7mentori/Shopping-Link-Copier?include_prereleases&amp;label=preview&amp;color=315BC4" alt="사전 출시를 포함한 최신 버전"></a>
  <a href="../LICENSE"><img src="https://img.shields.io/github/license/7mentori/Shopping-Link-Copier?color=555D6D" alt="라이선스 MIT"></a>
</p>

<p align="center">
  <a href="https://github.com/7mentori/Shopping-Link-Copier/releases/download/v1.0.1/Shopping-Link-Copier-v1.0.1.zip"><strong>사전 출시 버전 v1.0.1 · 확장 프로그램 ZIP</strong></a> &nbsp;·&nbsp; <a href="https://github.com/7mentori/Shopping-Link-Copier/releases/download/v1.0.0/Shopping-Link-Copier-v1.0.0-source.zip"><strong>안정 버전 v1.0.0 · 소스 ZIP</strong></a><br>
  <a href="https://github.com/7mentori/Shopping-Link-Copier/releases/tag/v1.0.1">출시 정보 · v1.0.1</a> &nbsp;·&nbsp; <a href="https://github.com/7mentori/Shopping-Link-Copier/releases">모든 버전</a>
</p>

![TRPLUS 상품 페이지 오른쪽에 있는 복사 버튼과 한국어 복사 완료 알림](screenshots/chrome-copy-ko.png)

*Chrome으로 연 TRPLUS 상품 페이지입니다. 상품명 옆으로 옮긴 버튼을 클릭하면 오른쪽 아래에 복사 완료 알림이 나타납니다. 화면은 사전 출시 버전입니다.*

[설치](#설치) · [복사](#복사) · [설정](#설정) · [지원 사이트](#지원-사이트) · [자주 묻는 질문](#자주-묻는-질문) · [개발](#개발) · [변경 기록](#변경-기록)

## 설치

Windows, macOS, Linux용 데스크톱 Chrome 102 이상에서 사용하세요. CPU 종류에 관계없이 같은 ZIP을 사용합니다. 빌드나 회원 가입은 필요 없습니다.

1. ZIP 파일 하나를 선택해 계속 사용할 폴더에 압축을 풉니다. 안정 버전은 `Shopping-Link-Copier` 하위 폴더로 들어갑니다. 사전 출시 버전은 압축을 푼 폴더 바로 아래에 `manifest.json`이 있습니다.
2. Chrome에서 `chrome://extensions`를 열고 **개발자 모드**를 켭니다.
3. **압축해제된 확장 프로그램을 로드합니다**를 클릭하고 `manifest.json`이 바로 들어 있는 폴더를 선택합니다. 이미 열어 둔 상품 페이지를 새로고침합니다.

> 업데이트할 때는 기존 폴더의 파일을 교체하고 Chrome에서 새로고침을 누릅니다. 설정을 유지하려면 확장 프로그램을 삭제하지 마세요.

## 복사

상품 상세 페이지에서 오른쪽 **플로팅 버튼**이나 Chrome 툴바의 **확장 프로그램 아이콘**을 클릭한 다음 메모나 메시지에 붙여 넣습니다. 확장 프로그램 메뉴에서 아이콘을 고정할 수 있습니다.

### 붙여넣기 결과

위 상품 링크에서 `?utm_source=readme`는 제거되고 상품 번호 `014384440`은 그대로 유지됩니다.

```text
[特力屋] 泰國DKW 提把收納籃 沉穩灰 L
https://www.trplus.com.tw/p/014384440
```

버튼을 드래그하면 위치가 자동으로 저장됩니다. 아래 예에서는 상품명 옆으로 옮겼습니다.

![상품명과 하트 아이콘 사이로 이동한 복사 버튼](screenshots/chrome-drag.png)

## 설정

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

![복사 형식 미리보기와 쇼핑몰 10곳의 개별 스위치가 표시된 한국어 설정 화면](screenshots/chrome-settings-ko.png)

</details>

## 지원 사이트

PChome 24h · momo · Shopee Taiwan · Yahoo Shopping Taiwan · Books.com.tw<br>
Eslite Online · ETMall · Coupang Taiwan · TRPLUS · Ruten

Chrome 언어에 따라 한국어, 중국어 번체 및 간체, 영어, 일본어, 프랑스어, 스페인어를 지원하며 그 외에는 영어로 표시됩니다. 상품명은 원문 그대로 복사됩니다.

## 자주 묻는 질문

### 버튼이 보이지 않거나 상품명이 잘못 복사되면 어떻게 하나요?

검색 결과나 카테고리 페이지는 지원하지 않습니다. 버튼이 보이지 않으면 사이트와 버튼 설정을 확인하고 페이지가 로드될 때까지 기다리세요. 사이트 개편, 로그인 및 인증 화면은 상품 인식에 영향을 줄 수 있습니다. 특정 색상이나 크기를 공유하려면 정리된 링크를 다시 열어 확인하세요.

### 쇼핑몰 이름을 빼고 복사할 수 있나요?

쇼핑몰 이름 추가를 끄면 상품명과 URL만 두 줄로 복사됩니다. 다음 상품을 바로 아래에 붙여 넣으려면 빈 줄 추가도 끄세요.

### 추적 매개변수와 상품 번호는 어떻게 처리하나요?

일반적인 추적 매개변수를 제거합니다. 사전 출시 버전은 Shopee 링크를 `/product/{shopId}/{itemId}` 형식으로 정리하고 Yahoo의 `gdsale.asp`에서는 `gdid`를 확인합니다. 대표 URL이 다른 상품을 가리키면 현재 상품 URL을 사용합니다.

### 개인정보 및 제한 사항

상품 정보는 브라우저에서 처리하고 설정은 기기에 저장합니다. 확장 프로그램은 상품 정보를 외부 서비스로 보내지 않으며 클립보드 쓰기 권한만 요청합니다.

## 개발

툴바는 `background/`의 서비스 워커를 호출합니다. 두 버튼 모두 `content/`에서 복사를 처리합니다. `core/`는 페이지를 판별하고 `parsers/`의 사이트별 모듈과 함께 상품명과 URL을 검증합니다. `options/`는 설정을 `chrome.storage.local`에 저장합니다.

Node.js 24에서 테스트했습니다. 빌드 없이 소스를 바로 로드할 수 있습니다. 저장소 루트에서 Node.js로 다음 명령을 실행하세요. 자동 테스트는 페이지와 Chrome API를 모의 실행합니다. 실제 사이트의 확인 절차는 다음 문서를 참조하세요. [테스트 계획](../TEST_PLAN.md)

```bash
node --test tests/test-*.js
```

## 변경 기록

**[v1.0.1 · 사전 출시 버전](https://github.com/7mentori/Shopping-Link-Copier/releases/tag/v1.0.1)** · 2027-01-01<br>
상품 링크 검증과 Shopee 및 Yahoo 인식을 개선하고 7개 언어를 지원합니다. 꺼 둔 복사 옵션은 업데이트 후에도 유지됩니다.

**[v1.0.0 · 안정 버전](https://github.com/7mentori/Shopping-Link-Copier/releases/tag/v1.0.0)** · 2026-11-26<br>
쇼핑몰 10곳, 두 가지 복사 방법과 영어 및 중국어 번체 인터페이스를 지원합니다.

[전체 변경 기록](../CHANGELOG.md) · [모든 버전](https://github.com/7mentori/Shopping-Link-Copier/releases)

---

제작자 · [7mentori](https://github.com/7mentori)　/　라이선스 · [MIT](../LICENSE)
