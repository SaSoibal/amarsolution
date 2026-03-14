<?php
namespace App\Models;

use App\Models\Order;
use Illuminate\Database\Eloquent\Model;

class Customer extends Model
{
    /**
     * Allow mass assignment for convenience in this demo.
     */
    protected $guarded = [];

    public function orders()
    {
        return $this->hasMany(Order::class);
    }
}
