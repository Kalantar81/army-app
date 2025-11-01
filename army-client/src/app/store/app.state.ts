import { PersonalState } from '../features/personal/store/personal.state';
import { HomeState } from '../features/home/store/home.state';

export interface AppState {
  personal: PersonalState;
  home: HomeState;
  // Add other feature states here as they are created
  // services: ServicesState;
  // eventLog: EventLogState;
  // contact: ContactState;
}
