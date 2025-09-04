import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';

function BT3() {
    return (
        <div className='d-flex'>
            <Card style={{ width: '18rem' }}>
                <Card.Img variant="top" src="https://cdn.24h.com.vn/upload/2-2022/images/2022-05-30/medium/macbook-air-2022-cover-1653894151-237-width740height555.jpg"
                    style={{ height: '200px', objectFit: 'cover' }} />
                <Card.Body>
                    <Card.Text>
                        MacBook Air 2022 có thể xem là một con 'quái vật' của thị trường laptop năm nay. Tuy nhiên, mẫu laptop mới nhất của Apple lại có một điểm yếu bất ngờ.
                    </Card.Text>
                    <div className="d-flex justify-content-between align-items-center">
                        <Button variant="primary">Xem chi tiết</Button>
                        <p className="fw-bold text-danger mb-0">30.000.000 đ</p>
                    </div>
                </Card.Body>
            </Card>
            <Card style={{ width: '18rem' }}>
                <Card.Img variant="top" src="https://cdn.chotot.com/qr10OABZG9GiEd-2j_te3Mjj2fQs_vk0e5Q85npknvM/preset:view/plain/81de52428857051195c3016be1795a85-2947145412848874172.jpg"
                    style={{ height: '200px', objectFit: 'cover' }} />
                <Card.Body>
                    <Card.Text>
                        MacBook Air 2022 có thể xem là một con 'quái vật' của thị trường laptop năm nay. Tuy nhiên, mẫu laptop mới nhất của Apple lại có một điểm yếu bất ngờ.
                    </Card.Text>
                    <div className="d-flex justify-content-between align-items-center">
                        <Button variant="primary">Xem chi tiết</Button>
                        <p className="fw-bold text-danger mb-0">30.000.000 đ</p>
                    </div>
                </Card.Body>
            </Card>

        </div>

    );
}

export default BT3;