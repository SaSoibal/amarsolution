<?php
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use OpenAI;

class OrderExtractionController extends Controller
{
    public function extract(Request $request)
    {
        $text = $request->input('text');

        $client = OpenAI::client(env('OPENAI_API_KEY'));

        $response = $client->chat()->create([
            'model'    => 'gpt-4o-mini',
            'messages' => [
                [
                    'role'    => 'system',
                    'content' => 'Extract structured order information from text and return JSON ONLY, without extra text or explanations.',
                ],
                [
                    'role'    => 'user',
                    'content' => $text,
                ],
            ],
        ]);
        
        $rawContent = $response->choices[0]->message->content ?? '';
        $rawContent = trim($rawContent);
        $rawContent = preg_replace('/^```json\s*|\s*```$/i', '', $rawContent);

        $data = json_decode($rawContent, true);

        if (json_last_error() !== JSON_ERROR_NONE) {
            return response()->json([
                'error'      => 'Invalid JSON returned by model',
                'raw'        => $rawContent,
                'json_error' => json_last_error_msg(),
            ], 500);
        }

        return response()->json($data);
    }
}
