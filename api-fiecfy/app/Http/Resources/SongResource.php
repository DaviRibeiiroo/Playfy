<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class SongResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'title' => $this->title,
            'duration' => $this->duration_formatted,
            'duration_seconds' => $this->duration_seconds,
            'is_explicit' => (bool) $this->is_explicit,
            'audio_url' => $this->audio_url,
            'album' => $this->whenLoaded('album', fn () => [
                'id' => $this->album->id,
                'title' => $this->album->title,
                'cover_image' => $this->album->cover_image,
                'artist' => $this->album->artista->name ?? null,
            ]),
        ];
    }
}
