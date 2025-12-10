import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { SimpsonsCharacter } from '@app/Models/TheSimpson/character.model';
import { SimpsonsApiService } from '@app/Services/Recipes/thesimpson-api-services';

@Component({
  selector: 'app-simpson-recipes',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './thesimpson-recipes.html',
  styleUrls: ['./thesimpson-recipes.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SimpsonRecipes implements OnInit {
  protected character!: SimpsonsCharacter;

  constructor(
    private _simpsonsApiService: SimpsonsApiService,
    private _activatedRoute: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this._activatedRoute.params.subscribe(params => {
      const id = params['id'];
      if (id) {
        this._simpsonsApiService
          .getCharacterById(+id)
          .subscribe((response: SimpsonsCharacter) => {
            this.character = response;
          });
      }
    });
  }

  navigateToList(): void {
    window.history.back();
  }
}

