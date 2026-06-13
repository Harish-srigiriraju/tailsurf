import homeReducer, { setProfileData, resetHomeState, setHomeJsonValue } from '../slice/homeSliceNew';

describe('homeSliceNew', () => {
  const initialState = { storeSlug: '', profileData: null };

  test('returns initial state', () => {
    expect(homeReducer(undefined, { type: 'unknown' })).toEqual(initialState);
  });

  test('setProfileData stores profile', () => {
    const profile = { firstName: 'Test', lastName: 'User', id: 1 };
    const state = homeReducer(initialState, setProfileData(profile));
    expect(state.profileData).toEqual(profile);
  });

  test('setHomeJsonValue stores slug', () => {
    const state = homeReducer(initialState, setHomeJsonValue('testslug'));
    expect(state.storeSlug).toBe('testslug');
  });

  test('resetHomeState clears all data', () => {
    const dirtyState = {
      storeSlug: 'sarah-3',
      profileData: { firstName: 'Sarah', id: 3 },
    };
    const state = homeReducer(dirtyState, resetHomeState());
    expect(state).toEqual(initialState);
  });

  test('resetHomeState clears profile data (prevents data leak between users)', () => {
    const sarahState = {
      storeSlug: 'sarah-3',
      profileData: { firstName: 'Sarah', lastName: 'Reel', id: 3 },
    };
    const state = homeReducer(sarahState, resetHomeState());
    expect(state.profileData).toBeNull();
    expect(state.storeSlug).toBe('');
  });
});
