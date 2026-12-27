
import {
  Component,
  OnDestroy,
  OnInit,
  ChangeDetectorRef
} from '@angular/core';

interface StoryPhoto {
  src: string;
  alt: string;
}

@Component({
  selector: 'app-our-story',
  standalone: true,
  templateUrl: './our-story.component.html',
  styleUrls: ['./our-story.component.scss']
})
export class OurStoryComponent implements OnInit, OnDestroy {

  currentPhoto = 0;

  photos: StoryPhoto[] = [
    {
      src: 'assets/images/story-photo-1.jpg',
      alt: 'Byron and Ivy wedding photo 1'
    },
    {
      src: 'assets/images/story-photo-2.jpg',
      alt: 'Byron and Ivy wedding photo 2'
    },
    {
      src: 'assets/images/story-photo-3.jpg',
      alt: 'Byron and Ivy wedding photo 3'
    }
  ];

  private carouselInterval?: ReturnType<typeof setInterval>;
  private readonly carouselDelay = 4000;

  private touchStartX = 0;
  private readonly swipeThreshold = 40;

  constructor(private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.startCarousel();
  }

  ngOnDestroy(): void {
    this.stopCarousel();
  }

  startCarousel(): void {
    this.stopCarousel();

    if (this.photos.length <= 1) return;

    this.carouselInterval = setInterval(() => {
      this.nextPhoto();
    }, this.carouselDelay);
  }

  stopCarousel(): void {
    if (this.carouselInterval !== undefined) {
      clearInterval(this.carouselInterval);
      this.carouselInterval = undefined;
    }
  }

  nextPhoto(): void {
    if (this.photos.length === 0) return;

    this.currentPhoto =
      (this.currentPhoto + 1) % this.photos.length;

    this.cdr.detectChanges();
  }

  previousPhoto(): void {
    if (this.photos.length === 0) return;

    this.currentPhoto =
      (this.currentPhoto - 1 + this.photos.length) % this.photos.length;

    this.cdr.detectChanges();
  }

  selectPhoto(index: number): void {
    if (index < 0 || index >= this.photos.length) return;

    this.currentPhoto = index;
    this.startCarousel();
    this.cdr.detectChanges();
  }

  onTouchStart(event: TouchEvent): void {
    if (event.changedTouches.length > 0) {
      this.touchStartX = event.changedTouches[0].screenX;
    }
  }

  onTouchEnd(event: TouchEvent): void {
    if (event.changedTouches.length === 0) return;

    const touchEndX = event.changedTouches[0].screenX;
    const swipeDistance = this.touchStartX - touchEndX;

    if (Math.abs(swipeDistance) < this.swipeThreshold) return;

    if (swipeDistance > 0) {
      this.nextPhoto();
    } else {
      this.previousPhoto();
    }

    this.startCarousel();
  }
}
