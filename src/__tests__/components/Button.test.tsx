/**
 * Button Component Unit Tests
 *
 * Comprehensive test suite for the Button component
 * covering all variants, sizes, states, and interactions.
 *
 * @module __tests__/components/Button.test
 * @description Unit tests for Button component
 */

import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import { Button } from '../../components/common/Button';

// ============================================================================
// RENDERING TESTS
// ============================================================================

describe('Button Component', () => {
  describe('Rendering', () => {
    it('should render with title text', () => {
      const { getByText } = render(<Button title="Click Me" />);
      expect(getByText('Click Me')).toBeTruthy();
    });

    it('should render all variant styles', () => {
      const variants = ['primary', 'secondary', 'ghost', 'danger', 'success'] as const;

      variants.forEach(variant => {
        const { getByText } = render(
          <Button title={`${variant} button`} variant={variant} />
        );
        expect(getByText(`${variant} button`)).toBeTruthy();
      });
    });

    it('should render all size variations', () => {
      const sizes = ['small', 'medium', 'large'] as const;

      sizes.forEach(size => {
        const { getByText } = render(
          <Button title={`${size} button`} size={size} />
        );
        expect(getByText(`${size} button`)).toBeTruthy();
      });
    });

    it('should render with left icon', () => {
      const { getByText } = render(
        <Button title="With Icon" leftIcon="check" />
      );
      expect(getByText('With Icon')).toBeTruthy();
    });

    it('should render with right icon', () => {
      const { getByText } = render(
        <Button title="With Icon" rightIcon="arrow-right" />
      );
      expect(getByText('With Icon')).toBeTruthy();
    });

    it('should render full width button', () => {
      const { getByText } = render(
        <Button title="Full Width" fullWidth />
      );
      expect(getByText('Full Width')).toBeTruthy();
    });
  });

  // ============================================================================
  // INTERACTION TESTS
  // ============================================================================

  describe('Interactions', () => {
    it('should call onPress when pressed', () => {
      const onPressMock = jest.fn();
      const { getByText } = render(
        <Button title="Press Me" onPress={onPressMock} />
      );

      fireEvent.press(getByText('Press Me'));
      expect(onPressMock).toHaveBeenCalledTimes(1);
    });

    it('should not call onPress when disabled', () => {
      const onPressMock = jest.fn();
      const { getByText } = render(
        <Button title="Disabled" onPress={onPressMock} disabled />
      );

      fireEvent.press(getByText('Disabled'));
      expect(onPressMock).not.toHaveBeenCalled();
    });

    it('should not call onPress when loading', () => {
      const onPressMock = jest.fn();
      const { getByRole } = render(
        <Button title="Loading" onPress={onPressMock} loading />
      );

      fireEvent.press(getByRole('button'));
      expect(onPressMock).not.toHaveBeenCalled();
    });
  });

  // ============================================================================
  // STATE TESTS
  // ============================================================================

  describe('States', () => {
    it('should show loading indicator when loading', () => {
      const { queryByText } = render(
        <Button title="Loading" loading />
      );

      // Title should not be visible when loading
      expect(queryByText('Loading')).toBeNull();
    });

    it('should apply disabled styles when disabled', () => {
      const { getByRole } = render(
        <Button title="Disabled" disabled />
      );

      const button = getByRole('button');
      expect(button.props.accessibilityState.disabled).toBe(true);
    });

    it('should have correct accessibility role', () => {
      const { getByRole } = render(
        <Button title="Accessible" />
      );

      expect(getByRole('button')).toBeTruthy();
    });

    it('should have correct accessibility label', () => {
      const { getByLabelText } = render(
        <Button title="My Button" />
      );

      expect(getByLabelText('My Button')).toBeTruthy();
    });
  });

  // ============================================================================
  // STYLING TESTS
  // ============================================================================

  describe('Styling', () => {
    it('should accept custom style prop', () => {
      const customStyle = { marginTop: 20 };
      const { getByRole } = render(
        <Button title="Styled" style={customStyle} />
      );

      const button = getByRole('button');
      expect(button.props.style).toBeDefined();
    });

    it('should accept custom text style prop', () => {
      const customTextStyle = { fontWeight: 'bold' };
      const { getByText } = render(
        <Button title="Styled Text" textStyle={customTextStyle} />
      );

      expect(getByText('Styled Text')).toBeTruthy();
    });
  });
});

// ============================================================================
// SNAPSHOT TESTS
// ============================================================================

describe('Button Snapshots', () => {
  it('should match primary button snapshot', () => {
    const tree = render(
      <Button title="Primary" variant="primary" />
    ).toJSON();

    expect(tree).toMatchSnapshot();
  });

  it('should match secondary button snapshot', () => {
    const tree = render(
      <Button title="Secondary" variant="secondary" />
    ).toJSON();

    expect(tree).toMatchSnapshot();
  });

  it('should match disabled button snapshot', () => {
    const tree = render(
      <Button title="Disabled" disabled />
    ).toJSON();

    expect(tree).toMatchSnapshot();
  });

  it('should match loading button snapshot', () => {
    const tree = render(
      <Button title="Loading" loading />
    ).toJSON();

    expect(tree).toMatchSnapshot();
  });
});
