<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;

class AlbunsRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            "artistas_id" => "required|integer|exists:artistas,id",
            "title" => "required|string",
            "release_year" => "required|integer",
            "cover" => "nullable|image|max:2048",
            "cover_image" => "required_without:cover|string",
        ];
    }
}
