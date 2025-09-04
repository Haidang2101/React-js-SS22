import Alert from 'react-bootstrap/Alert';
import { X } from 'react-bootstrap-icons';
function BT5() {
    const alerts = [
        { variant: 'success', text: 'Thêm tài khoản thành công' },
        { variant: 'danger', text: 'Thêm mới tài khoản thất bại' },
        { variant: 'warning', text: 'Tên không được để trống' },
    ];

    return (
        <>
            {alerts.map((alert, index) => (
                <Alert key={index}
                    variant={alert.variant}
                    className="d-flex justify-content-between align-items-center">
                    <p className="mb-0">{alert.text}</p>
                    <X />
                </Alert>
            ))}
        </>
    );
}

export default BT5;