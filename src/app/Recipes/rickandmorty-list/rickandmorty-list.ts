import { ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { RickApiServices } from '@app/Services/Recipes/rickandmorty-api-services';
import { CharacterDetail, CharacterResponse } from '@app/Models/RickandMorty/character.model';

@Component({
  selector: 'app-rick-list',
  standalone: true,
  imports: [CommonModule, HttpClientModule],
  templateUrl: './rickandmorty-list.html',
  styleUrls: ['./rickandmorty-list.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RickList implements OnInit {
  characters: CharacterDetail[] = [];
  totalCount: number = 0;

  constructor(
    private _rickApiService: RickApiServices,
    private _router: Router,
    private _cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this._rickApiService.getCharacters().subscribe((recibeResponse: CharacterResponse) => {
      this.characters = recibeResponse.results;
      this.totalCount = recibeResponse.info.count;
      this._cdr.markForCheck();
    });
  }

  navigateToDetail(characterId: number) {
    this._router.navigate(['/rick-recipes', characterId]); 
  }
}