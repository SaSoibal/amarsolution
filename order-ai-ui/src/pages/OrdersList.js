import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function OrdersList() {

    const [orders, setOrders] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        axios.get("http://localhost:8000/api/orders")
            .then((res) => {
                setOrders(res.data);
            })
            .catch((error) => {
                console.error("Error fetching orders:", error);
            });
    }, []);

    return (
        <div className="container py-3">

            {/* Header */}
            <div className="d-flex justify-content-between align-items-center mb-3">
                <h1 className="h4 mb-0">Orders List</h1>
                <button
                    onClick={() => navigate("/")}
                    className="btn btn-secondary"
                >
                    ← Back to Extract Page
                </button>
            </div>

            {/* Orders Table */}
            <div className="table-responsive">
                <table className="table table-striped table-bordered mb-0">
                    <thead className="table-light">
                        <tr>
                            <th>Customer Name</th>
                            <th>Phone</th>
                            <th>Product</th>
                            <th>Quantity</th>
                            <th>Size</th>
                            <th>Payment Method</th>
                            <th>Created Date</th>
                        </tr>
                    </thead>

                    <tbody>
                        {orders.length > 0 ? (
                            orders.map((order) => (
                                <tr key={order.id}>
                                    <td>{order.customer?.name}</td>
                                    <td>{order.customer?.phone}</td>
                                    <td>{order.product_name}</td>
                                    <td>{order.quantity}</td>
                                    <td>{order.size}</td>
                                    <td>{order.payment_method}</td>
                                    <td>{order.created_at}</td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="7" className="text-center">
                                    No orders found
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

        </div>
    );
}

export default OrdersList;