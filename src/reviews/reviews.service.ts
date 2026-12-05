import { Injectable } from '@nestjs/common';

@Injectable()
export class ReviewsService {
  constructor() {}
  public getAll() {
    return [
      { id: 1, title: 'review 1', rating: 4, comment: 'Review 1 comment' },
      { id: 2, title: 'review 2', rating: 3, comment: 'Review 2 comment' },
      { id: 3, title: 'review 3', rating: 2, comment: 'Review 3 comment' },
    ];
  }
}
