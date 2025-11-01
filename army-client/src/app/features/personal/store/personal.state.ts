import { EntityState } from '@ngrx/entity';
import { Person } from '../components/persons-list/persons-list.component';

export interface PersonalState extends EntityState<Person> {
  loading: boolean;
  error: string | null;
  selectedPersonId: number | null;
}

export const initialPersonalState: PersonalState = {
  ids: [],
  entities: {},
  loading: false,
  error: null,
  selectedPersonId: null
};
