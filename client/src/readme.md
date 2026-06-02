![alt text](image.png)

갈아끼울 수 있는 api 환경??을 만들자

app - product section에 api impl 주입
infrastructure - api
product section -> api interface에 의존

ProductAPI 호출 -> 요청에 대한 검증(Domain) -> 예외 던짐

---

service = hook : 비즈니스 로직
controller -> component : service와 view 조합??
