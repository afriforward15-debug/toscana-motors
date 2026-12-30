import React, { useRef, useState } from 'react';
import {
  Heart,
  Play,
  Camera,
  Gauge,
  Fuel,
  Cog,
  Calendar,
  MessageCircle,
  Eye,
} from 'lucide-react';
import {
  formatZAR,
  formatKm,
  calculateMonthlyPayment,
  buildWhatsAppUrl,
} from '../data/vehicles';

export default function VehicleCard({
  vehicle,
  isSaved,
  isCompared,
  onToggleSave,
  onToggleCompare,
  onOpenDetail,
}) {
  const videoRef = useRef(null);
  const [mountVideo, setMountVideo] = useState(false);
  const [isPlayingVideo, setIsPlayingVideo] = useState(false);

  const monthly = calculateMonthlyPayment({ price: vehicle.price });
  const isSold = vehicle.status === 'Sold';

  const handleMouseEnter = () => {
    if (!vehicle.videoUrl || isSold) return;
    setMountVideo(true);
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      const playPromise = videoRef.current.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => setIsPlayingVideo(true))
          .catch(() => setIsPlayingVideo(false));
      }
    }
  };

  const handleToggleMobileVideo = (e) => {
    e.stopPropagation();
    if (!vehicle.videoUrl || isSold) return;
    if (isPlayingVideo) {
      videoRef.current?.pause();
      setIsPlayingVideo(false);
    } else {
      setMountVideo(true);
      setTimeout(() => {
        if (videoRef.current) {
          videoRef.current.currentTime = 0;
          videoRef.current
            .play()
            .then(() => setIsPlayingVideo(true))
            .catch(() => setIsPlayingVideo(false));
        }
      }, 40);
    }
  };

  const handleMouseLeave = () => {
    if (videoRef.current) {
      videoRef.current.pause();
    }
    setIsPlayingVideo(false);
  };

  const waUrl = buildWhatsAppUrl(
    `Hi Toscana Motors, I'm interested in the ${vehicle.year} ${vehicle.make} ${vehicle.model} (Stock: ${vehicle.stockNo}) listed at ${formatZAR(vehicle.price)}. Is it still available?`
  );

  return (
    <article
      className="vehicle-card"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div
        className="vehicle-media"
        onClick={() => onOpenDetail(vehicle)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === 'Enter' && onOpenDetail(vehicle)}
      >
        <img
          src={vehicle.image}
          alt={`${vehicle.year} ${vehicle.make} ${vehicle.model}`}
          loading="lazy"
          decoding="async"
        />

        {mountVideo && vehicle.videoUrl && !isSold && (
          <video
            ref={videoRef}
            className={`vehicle-hover-video ${isPlayingVideo ? 'playing' : ''}`}
            src={vehicle.videoUrl}
            autoPlay
            muted
            loop
            playsInline
            onPlaying={() => setIsPlayingVideo(true)}
          />
        )}

        {isSold && (
          <div className="sold-overlay">
            <span className="sold-stamp">SOLD</span>
          </div>
        )}

        <div className="media-top-badges">
          <div className="badge-group">
            {isSold ? (
              <span className="badge badge-sold">Sold</span>
            ) : (
              vehicle.isNewArrival && <span className="badge badge-new">Just Arrived</span>
            )}
            {vehicle.videoUrl && !isSold && (
              <button
                type="button"
                className="badge badge-video"
                onClick={handleToggleMobileVideo}
                aria-label={isPlayingVideo ? 'Pause car video tour' : 'Play car video tour'}
              >
                <Play size={11} fill="currentColor" />
                {isPlayingVideo ? 'Playing Tour' : 'Video Tour'}
              </button>
            )}
          </div>

          <button
            type="button"
            className={`card-fav-btn ${isSaved ? 'saved' : ''}`}
            onClick={(e) => {
              e.stopPropagation();
              onToggleSave(vehicle.id);
            }}
            aria-label={isSaved ? 'Remove from saved' : 'Save vehicle'}
          >
            <Heart size={16} fill={isSaved ? 'currentColor' : 'none'} />
          </button>
        </div>

        <div className="media-bottom-strip">
          <span className="photo-count-pill">
            <Camera size={12} />
            {vehicle.gallery?.length || 1} Photos
          </span>
          <span className="photo-count-pill">{vehicle.stockNo}</span>
        </div>
      </div>

      <div className="vehicle-body">
        <div className="vehicle-title-row">
          <div className="vehicle-make-year">
            {vehicle.year} • {vehicle.bodyType}
          </div>
          <h3 className="vehicle-name" onClick={() => onOpenDetail(vehicle)}>
            {vehicle.make} {vehicle.model}
          </h3>
        </div>

        <div className="vehicle-price-box">
          <span className="vehicle-price tabular">{formatZAR(vehicle.price)}</span>
          <span className="vehicle-monthly tabular">Est. {formatZAR(monthly)} p/m</span>
        </div>

        <div className="vehicle-specs">
          <div className="spec-pill tabular">
            <Gauge size={14} />
            {formatKm(vehicle.mileage)}
          </div>
          <div className="spec-pill">
            <Cog size={14} />
            {vehicle.transmission}
          </div>
          <div className="spec-pill">
            <Fuel size={14} />
            {vehicle.fuel}
          </div>
          <div className="spec-pill">
            <Calendar size={14} />
            {vehicle.year} Model
          </div>
        </div>

        <div className="vehicle-actions">
          <button
            type="button"
            className="btn btn-outline"
            style={{ padding: '10px 12px', fontSize: '0.84rem' }}
            onClick={() => onOpenDetail(vehicle)}
          >
            <Eye size={15} />
            View &amp; Finance
          </button>
          <a
            href={waUrl}
            target="_blank"
            rel="noreferrer"
            className="btn btn-whatsapp"
            style={{ padding: '10px 12px', fontSize: '0.84rem' }}
          >
            <MessageCircle size={15} />
            WhatsApp
          </a>
        </div>

        <div className="vehicle-card-footer">
          <label className="compare-checkbox">
            <input
              type="checkbox"
              checked={isCompared}
              onChange={() => onToggleCompare(vehicle.id)}
            />
            Compare
          </label>
          <span>{vehicle.serviceHistory}</span>
        </div>
      </div>
    </article>
  );
}
