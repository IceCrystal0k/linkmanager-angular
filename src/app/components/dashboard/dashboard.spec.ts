import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { Dashboard } from './dashboard';
import { LinkService } from '../../services/link';

describe('Dashboard', () => {
    let component: Dashboard;
    let fixture: ComponentFixture<Dashboard>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [Dashboard]
        }).compileComponents();

        fixture = TestBed.createComponent(Dashboard);
        component = fixture.componentInstance;
        await fixture.whenStable();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });

    it('clears category links when a search returns no results', () => {
        const categoryLink = {
            id: 1,
            name: 'Category link',
            url: 'https://example.com',
            category_id: 1,
            category: { id: 1, name: 'Category', module_id: 1 },
            comment: '',
            description: ''
        };
        component.links.set([categoryLink]);
        vi.spyOn(TestBed.inject(LinkService), 'fetchItems').mockReturnValue(
            of({ status: 200, totalCount: 0, data: [categoryLink] })
        );

        component.fetchLinksBySearch('no results');

        expect(component.links()).toEqual([]);
    });
});
