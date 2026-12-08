<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use App\Models\Song;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Database\Eloquent\Casts\Attribute;

class Albuns extends Model
{
    use HasFactory, SoftDeletes;
    protected $fillable = ["artistas_id", "title", "release_year", "cover_image"];
    public function songs(){
        return $this->hasMany(Song::class, 'album_id');
    }
    
    public function artista() {
    return $this->belongsTo(Artistas::class, 'artistas_id');
    }

    public function title(): Attribute{
    return Attribute::make(
        set: fn (string $value) => mb_strtoupper($value));
    }

    protected function coverUrl(): Attribute{
        return Attribute::make(
            get: fn () => str_starts_with($this->cover_image, 'http')
                ? $this->cover_image
                : asset('storage/' . $this->cover_image),
        );
    }
}

