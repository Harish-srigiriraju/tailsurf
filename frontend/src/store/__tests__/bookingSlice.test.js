import bookingReducer, {
  setSelectedDate,
  setSlotTime,
  setBookingForm,
  updateBookingField,
  setTimeZone,
  resetBookingForm,
} from '../slice/bookingSlice';

describe('bookingSlice', () => {
  test('has correct initial state shape', () => {
    const state = bookingReducer(undefined, { type: '@@INIT' });
    expect(state).toEqual(
      expect.objectContaining({
        date: null,
        time: null,
        name: null,
        email: null,
        invoice: null,
        contactNumber: null,
        petName: null,
        petType: null,
        address: null,
        serviceLocation: null,
        specialInstruction: null,
        slotTime: [],
        selectedDate: null,
      })
    );
  });

  test('initial timezone uses browser timezone, not a hardcoded value', () => {
    const state = bookingReducer(undefined, { type: '@@INIT' });
    const browserTz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    expect(state.timezone).toBe(browserTz);
    expect(typeof state.timezone).toBe('string');
    expect(state.timezone.length).toBeGreaterThan(0);
  });

  describe('setSelectedDate', () => {
    test('sets the selected date', () => {
      const state = bookingReducer(undefined, setSelectedDate('2026-06-15'));
      expect(state.selectedDate).toBe('2026-06-15');
    });

    test('can set date to null', () => {
      const existing = bookingReducer(undefined, setSelectedDate('2026-06-15'));
      const state = bookingReducer(existing, setSelectedDate(null));
      expect(state.selectedDate).toBeNull();
    });
  });

  describe('setSlotTime', () => {
    test('sets slot time array', () => {
      const slots = ['09:00', '10:00', '11:00'];
      const state = bookingReducer(undefined, setSlotTime(slots));
      expect(state.slotTime).toEqual(slots);
    });

    test('replaces existing slot times', () => {
      const existing = bookingReducer(undefined, setSlotTime(['09:00']));
      const state = bookingReducer(existing, setSlotTime(['14:00', '15:00']));
      expect(state.slotTime).toEqual(['14:00', '15:00']);
    });

    test('can set to empty array', () => {
      const existing = bookingReducer(undefined, setSlotTime(['09:00']));
      const state = bookingReducer(existing, setSlotTime([]));
      expect(state.slotTime).toEqual([]);
    });
  });

  describe('setBookingForm', () => {
    test('merges booking data into state', () => {
      const state = bookingReducer(undefined, setBookingForm({
        name: 'Jane Doe',
        email: 'jane@example.com',
        petName: 'Buddy',
      }));
      expect(state.name).toBe('Jane Doe');
      expect(state.email).toBe('jane@example.com');
      expect(state.petName).toBe('Buddy');
    });

    test('preserves fields not in payload', () => {
      const existing = bookingReducer(undefined, setBookingForm({ name: 'Jane' }));
      const state = bookingReducer(existing, setBookingForm({ email: 'jane@test.com' }));
      expect(state.name).toBe('Jane');
      expect(state.email).toBe('jane@test.com');
    });
  });

  describe('updateBookingField', () => {
    test('updates a single field', () => {
      const state = bookingReducer(undefined, updateBookingField({ field: 'petType', value: 'Dog' }));
      expect(state.petType).toBe('Dog');
    });

    test('updates address field', () => {
      const state = bookingReducer(undefined, updateBookingField({ field: 'address', value: '123 Main St' }));
      expect(state.address).toBe('123 Main St');
    });
  });

  describe('setTimeZone', () => {
    test('updates timezone', () => {
      const state = bookingReducer(undefined, setTimeZone('America/New_York'));
      expect(state.timezone).toBe('America/New_York');
    });
  });

  describe('resetBookingForm', () => {
    test('resets to initial state', () => {
      const modified = bookingReducer(undefined, setBookingForm({
        name: 'Jane',
        email: 'jane@test.com',
        petName: 'Buddy',
      }));
      const state = bookingReducer(modified, resetBookingForm());
      expect(state.name).toBeNull();
      expect(state.email).toBeNull();
      expect(state.petName).toBeNull();
      expect(state.slotTime).toEqual([]);
    });
  });
});
