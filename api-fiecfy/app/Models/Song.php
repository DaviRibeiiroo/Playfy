<?php

namespace App\Models;

use Dom\Attr;
use Illuminate\Contracts\Database\Eloquent\CastsAttributes;
use Illuminate\Database\Eloquent\Casts\Attribute;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Support\Str;

class Song extends Model
{
    use HasFactory, SoftDeletes;
    protected $fillable = ["song_id", "playlist_id", "duration_seconds", "audio_url", "is_explicit", "track_number", "album_id"];
    public function album(){
        return $this->belongsTo(Albuns::class, 'album_id');
    }

    public function playlists(){
        return $this->belongsToMany(Playlist::class);
    }

    public function durationMusic(): Attribute{
        return Attribute::make(
            get: function(){
                return sprintf("%02d:%02d", intdiv($this->duration_seconds, 60), (int) $this->duration_seconds % 60);
            }
        );
    }

    public function title(): Attribute{
        return Attribute::make(
            set: fn(string $value) => Str::title($value)
        );
    }
}
