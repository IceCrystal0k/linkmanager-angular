import { Component, inject, input, OnDestroy, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { NgxEditorComponent, NgxEditorMenuComponent, Editor } from 'ngx-editor';
import { LinkModel } from '../../services/link';
import { CurrencyService } from '../../services/currency';
import { CategoryOption } from './category-list';


@Component({
    imports: [ReactiveFormsModule, MatFormFieldModule, MatSelectModule, NgxEditorComponent, NgxEditorMenuComponent],
    selector: 'app-link-edit',
    templateUrl: './link-edit.html'
})
export class LinkEdit implements OnDestroy {
    private fb = inject(FormBuilder);
    categories = input<CategoryOption[]>([]);
    isEditing = input(false);
    readonly editor = new Editor();
    currencies = inject(CurrencyService).getCurrencyList();
    activeTab = signal<'general' | 'extra'>('general');
    hoveredRating = signal<number | null>(null);
    readonly stars = [1, 2, 3, 4, 5];

    linkForm = this.fb.nonNullable.group({
        name: ['', [Validators.required, Validators.maxLength(255)]],
        url: ['', [Validators.required, Validators.maxLength(2048)]],
        category_id: [0, [Validators.required, Validators.min(1)]],
        description: ['', Validators.maxLength(255)],
        comment: ['', Validators.maxLength(4194303)],
        price: [undefined, Validators.maxLength(10)],
        currency_id: [undefined, Validators.maxLength(3)],
        rating: this.fb.control<number | null>(null, [Validators.min(1), Validators.max(10)]),
        username: ['', Validators.maxLength(255)],
        password: ['', Validators.maxLength(255)]
    });

    readonly form = this.linkForm;

    ngOnDestroy(): void {
        this.editor.destroy();
    }

    getSaveData(): Partial<LinkModel> | false {
        if (!this.linkForm.valid) {
            return false;
        }

        const formData = this.linkForm.getRawValue();
        return { ...formData, rating: formData.rating ?? null };
    }

    setRating(rating: number): void {
        const ratingControl = this.linkForm.controls.rating;
        ratingControl.setValue(rating === 1 && ratingControl.value != null ? null : rating);
        this.hoveredRating.set(null);
    }

    getStarFillPercentage(star: number): number {
        const rating = this.hoveredRating() ?? this.linkForm.controls.rating.value ?? 0;
        return Math.max(0, Math.min(100, (rating - (star - 1) * 2) * 50));
    }
}
