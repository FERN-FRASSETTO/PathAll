import React from 'react';
import { render, screen } from '@testing-library/react';
import Header from '../../components/Header';

describe('Header Component', () => {
  test('renders the header with navigation links', () => {
    render(<Header />);
    
    const titleElement = screen.getByText(/Histo Portal/i);
    expect(titleElement).toBeInTheDocument();

    const navLinks = ['Histology', 'Embryology', 'Pathology', 'Glossary', 'Quiz'];
    navLinks.forEach(link => {
      const linkElement = screen.getByText(link);
      expect(linkElement).toBeInTheDocument();
    });
  });

  test('contains a logo', () => {
    render(<Header />);
    const logoElement = screen.getByAltText(/logo/i);
    expect(logoElement).toBeInTheDocument();
  });
});