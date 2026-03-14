<?php
namespace App\Http\Controllers;

use App\Models\Customer;
use App\Models\Order;
use Illuminate\Http\Request;

class OrderController extends Controller
{
    public function index()
    {
        return Order::with('customer')->latest()->get();
    }
    public function show($id)
    {
        return Order::with('customer')->findOrFail($id);
    }
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name'                 => 'required|string',
            'phone'                => 'required|string',
            'address'              => 'nullable|string',
            'payment_method'       => 'nullable|string',
            'items'                => 'required|array|min:1',
            'items.*.product_name' => 'required|string',
            'items.*.quantity'     => 'nullable|integer|min:1',
            'items.*.size'         => 'nullable|string',
        ]);

        $customer = Customer::create([
            'name'    => $validated['name'],
            'phone'   => $validated['phone'],
            'address' => $validated['address'] ?? null,
        ]);

        foreach ($validated['items'] as $item) {
            Order::create([
                'customer_id'    => $customer->id,
                'product_name'   => $item['product_name'],
                'quantity'       => $item['quantity'] ?? 1,
                'size'           => $item['size'] ?? null,
                'payment_method' => $validated['payment_method'] ?? null,
            ]);
        }

        return response()->json(['message' => 'Order saved']);
    }
}
