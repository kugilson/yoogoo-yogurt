import { render, screen, fireEvent } from '@testing-library/react';
import Customizer from './Customizer';
import { CUSTOMIZER_DATA } from '../constants';

// Add type declarations for Jest globals to fix TypeScript errors
declare const jest: any;
declare const describe: any;
declare const beforeEach: any;
declare const test: any;
declare const expect: any;

// Mock Props
const mockClose = jest.fn();
const mockAddToCart = jest.fn();

describe('Customizer Component', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('renders base selection and defaults', () => {
    render(<Customizer onClose={mockClose} onAddToCart={mockAddToCart} />);
    
    // Check Title
    expect(screen.getByText('Build Your Bowl')).toBeInTheDocument();
    
    // Check Default Base (Original)
    expect(screen.getByText('Original')).toBeInTheDocument();
    
    // Check Default Price (Medium Size Price)
    const defaultPrice = CUSTOMIZER_DATA.sizes.find(s => s.id === 'm')?.price.toFixed(2);
    expect(screen.getByText(`RM ${defaultPrice}`)).toBeInTheDocument();
  });

  test('updates price when size changes', () => {
    render(<Customizer onClose={mockClose} onAddToCart={mockAddToCart} />);
    
    // Click Large
    const largeBtn = screen.getByText('Large');
    fireEvent.click(largeBtn);
    
    const largePrice = CUSTOMIZER_DATA.sizes.find(s => s.id === 'l')?.price.toFixed(2);
    expect(screen.getByText(`RM ${largePrice}`)).toBeInTheDocument();
  });

  test('adds topping price to total', () => {
    render(<Customizer onClose={mockClose} onAddToCart={mockAddToCart} />);
    
    // Default Medium Price
    let expectedTotal = CUSTOMIZER_DATA.sizes.find(s => s.id === 'm')?.price || 0;
    
    // Add Strawberry (+1.50)
    const strawberryBtn = screen.getByText('Strawberry');
    fireEvent.click(strawberryBtn);
    expectedTotal += 1.50;
    
    expect(screen.getByText(`RM ${expectedTotal.toFixed(2)}`)).toBeInTheDocument();
  });

  test('limits toppings to 5', () => {
    render(<Customizer onClose={mockClose} onAddToCart={mockAddToCart} />);
    
    // Select first 5 toppings
    const toppings = screen.getAllByRole('button', { name: /\+RM/ }); // Simplified selector logic
    
    // Click 5 times
    for(let i=0; i<5; i++) {
        fireEvent.click(toppings[i]);
    }
    
    // Try 6th
    fireEvent.click(toppings[5]);
    
    // Expect Warning
    expect(screen.getByText(/You can only select up to 5 toppings/i)).toBeInTheDocument();
  });

  test('calls onAddToCart with correct data', () => {
    render(<Customizer onClose={mockClose} onAddToCart={mockAddToCart} />);
    
    const addToCartBtn = screen.getByText('Add to Order');
    fireEvent.click(addToCartBtn);
    
    expect(mockAddToCart).toHaveBeenCalledTimes(1);
    const payload = mockAddToCart.mock.calls[0][0];
    
    expect(payload.name).toContain('DIY Original Bowl');
    expect(payload.isCustom).toBe(true);
  });
});