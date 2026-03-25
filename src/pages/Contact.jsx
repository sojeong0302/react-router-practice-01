// TODO 7: props를 받아서 주문 요약을 렌더링하세요
//         - cart: 장바구니에 담긴 과일 배열
const Contact = ({ cart }) => {
  let sum = 0;
  for (let i = 0; i < cart.length; i++) {
    sum += cart[i].price;
  }
  return (
    <div style={{ padding: "20px" }}>
      <h2>주문 요약</h2>
      {/* TODO: 장바구니에 담긴 과일의 총 개수와 총 가격을 보여주세요 */}
      {/* 장바구니가 비어있으면 "장바구니에 담긴 상품이 없습니다" 메시지를 보여주세요 */}
      <p>여기에 주문 요약을 렌더링하세요</p>
      {cart.length ? (
        <>
          <p>총 개수: {cart.length}개</p>
          <p>총 가격: {sum}</p>
        </>
      ) : (
        <p>"장바구니에 담긴 상품이 없습니다"</p>
      )}
    </div>
  );
};

export default Contact;
