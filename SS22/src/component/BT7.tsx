import Toast from 'react-bootstrap/Toast';

function BT7() {
  return (
    <>
      {[   
        'Danger', 
      ].map((variant, idx) => (
        <Toast
          className="d-inline-block m-1"
          bg={variant.toLowerCase()}
          key={idx}
        >
          <Toast.Header>
            <strong className="me-auto">Cảnh báo</strong>
          </Toast.Header>
          <Toast.Body className={variant === 'Dark' ? 'text-white' : ""}>
            Lỗi kết nối máy chủ
          </Toast.Body>
        </Toast>
      ))}
    </>
  );
}

export default BT7;