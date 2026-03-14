import axios from "axios";
import { useState } from "react";

function ExtractOrder() {
    const [text, setText] = useState("");
    const [data, setData] = useState(null);
    const [editedJson, setEditedJson] = useState("");
    const [saveStatus, setSaveStatus] = useState(null);
    const [saveError, setSaveError] = useState(null);

    const extract = async () => {
        const res = await axios.post("http://127.0.0.1:8000/api/extract-order", {
            text: text,
        });

        setData(res.data);
        setEditedJson(JSON.stringify(res.data, null, 2));
        setSaveStatus(null);
        setSaveError(null);
    };

    const save = async () => {
        setSaveStatus(null);
        setSaveError(null);

        let parsed;
        try {
            parsed = JSON.parse(editedJson);
        } catch (err) {
            setSaveError("Invalid JSON: " + err.message);
            return;
        }

        console.log(parsed);


        const rawItems =
            parsed.items ??
            parsed.order_items ??
            parsed.products ??
            parsed.order ??
            parsed.orders ??
            null;

        let normalizedItems = rawItems;
        if (normalizedItems && !Array.isArray(normalizedItems)) {
            if (Array.isArray(normalizedItems.items)) {
                normalizedItems = normalizedItems.items;
            } else if (Array.isArray(normalizedItems.products)) {
                normalizedItems = normalizedItems.products;
            } else {
                normalizedItems = [normalizedItems];
            }
        }

        const items = (Array.isArray(normalizedItems) ? normalizedItems : [])
            .map((item) => ({
                product_name:
                    item.product_name ??
                    item.product ??
                    item.name ??
                    item.item ??
                    item.title ??
                    item.description ??
                    null,
                quantity: item.quantity ?? item.qty ?? item.count ?? 1,
                size: item.size ?? item.s ?? item.variant ?? null,
            }));

        const payload = {
            name:
                parsed.customer?.name ??
                parsed.name ??
                parsed.customer_name ??
                parsed.customer?.fullName ??
                parsed.customer?.full_name,
            phone: parsed.customer?.phone ?? parsed.phone ?? parsed.customer_phone,
            address: parsed.customer?.address ?? parsed.address,
            payment_method:
                parsed.payment_method ??
                parsed.paymentMethod ??
                parsed.payment,
            items,
        };

        if (!payload.name) {
            setSaveError("Missing required customer name.");
            return;
        }

        console.log(payload.items);


        if (!payload.items || payload.items.length === 0) {
            setSaveError("Missing required order items.");
            return;
        }

        try {
            await axios.post("http://127.0.0.1:8000/api/orders", payload);
            setSaveStatus("Order saved successfully.");
        } catch (err) {
            setSaveError(
                "Save failed: " +
                (err.response?.data?.message ?? err.message ?? "Unknown error")
            );
        }
    };

    return (
        <div className="container py-3">
            <h2 className="h4 mb-3">Paste Order Text</h2>

            <div className="mb-3">
                <textarea
                    className="form-control"
                    rows={10}
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="Paste the order text here..."
                />
            </div>

            <button className="btn btn-primary mb-4" onClick={extract}>
                Extract Order
            </button>

            {data && (
                <div className="card">
                    <div className="card-body">
                        <h3 className="h5">Extracted Data</h3>

                        <div className="mb-3">
                            <textarea
                                className="form-control"
                                rows={12}
                                value={editedJson}
                                onChange={(e) => setEditedJson(e.target.value)}
                            />
                        </div>

                        <div className="d-flex gap-2">
                            <button className="btn btn-success" onClick={save}>
                                Save
                            </button>
                            <button
                                className="btn btn-secondary"
                                onClick={() => setEditedJson(JSON.stringify(data, null, 2))}
                            >
                                Reset
                            </button>
                        </div>

                        {saveStatus && (
                            <div className="alert alert-success mt-3" role="alert">
                                {saveStatus}
                            </div>
                        )}
                        {saveError && (
                            <div className="alert alert-danger mt-3" role="alert">
                                {saveError}
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}

export default ExtractOrder;