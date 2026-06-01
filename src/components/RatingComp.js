/**
 * Custom Web Component for interactive 5-star rating selection.
 * Provides accessible, self-contained rating widget with visual feedback.
 *
 * Features:
 * - Web Component using Shadow DOM for style encapsulation
 * - 5-star rating display with interactive click handlers
 * - Hover preview showing which stars will be selected
 * - Customizable via HTML attributes (value, readonly)
 */

import styles from '../styles/star-rating.css?raw';

class StarRating extends HTMLElement {
  static get observedAttributes() {
    return ['value', 'readonly'];
  }

  /**
   * Initializes the Web Component with shadow DOM structure.
   * Sets up internal state variables and binds event handlers.
   */
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this._value = 0;
    this._readonly = false;

    this._handleClick = this._onClick.bind(this);
    this._handleMouseOver = this._onMouseOver.bind(this);
    this._handleMouseLeave = this._onMouseLeave.bind(this);

    // Shadow DOM markup and scoped styles
    this.shadowRoot.innerHTML = `
      <style>${styles}</style>
    
      <div class="stars-container">
        <span class="star-item" data-val="1">★</span> 
        <span class="star-item" data-val="2">★</span>
        <span class="star-item" data-val="3">★</span>
        <span class="star-item" data-val="4">★</span>
        <span class="star-item" data-val="5">★</span>
      </div>
    `;

    this.$stars = this.shadowRoot.querySelectorAll('.star-item');
    this.$container = this.shadowRoot.querySelector('.stars-container');
  }
    connectedCallback() {
    this.$stars.forEach(star => {
      star.addEventListener('click', this._handleClick);
      star.addEventListener('mouseover', this._handleMouseOver);
    });
    this.$container.addEventListener('mouseleave', this._handleMouseLeave);
    this._renderStars();
  }

  /**
   * Called when element is removed from DOM.
   * Cleans up event listeners to prevent memory leaks.
   */
  disconnectedCallback() {
    this.$stars.forEach(star => {
      star.removeEventListener('click', this._handleClick);
      star.removeEventListener('mouseover',this._handleMouseOver);
    });
    this.$container.removeEventListener('mouseleave', this._handleMouseLeave);
  }

  /**
   * Called when observed attribute (value or readonly) changes.
   * Updates internal state and re-renders the star display.
   */
  attributeChangedCallback(name, oldValue, newValue) {
    if (name === 'value') {
      this._value = Number(newValue) || 0;
      this._renderStars();
    } else if (name === 'readonly') {
      this._readonly = this.hasAttribute('readonly');
      this._renderStars();
    }
  }

  get value() {
    return this._value;
  }

  set value(val) {
    this.setAttribute('value', val);
  }

  get readonly() {
    return this._readonly;
  }

  set readonly(val) {
    if (val) {
      this.setAttribute('readonly', '');
    } else {
      this.removeAttribute('readonly');
    }
  }

  /**
   * Handles star click events.
   * Dispatches custom 'rating-change' event with rating value.
   * Only works if not in readonly mode.
   */
  _onClick(e) {
    if (this._readonly) return;
    const clickedValue = Number(e.target.getAttribute('data-val'));
    this.value = clickedValue;
    this.dispatchEvent(new CustomEvent('rating-change', {
      detail: { rating: clickedValue },
      bubbles: true,
      composed: true
    }));
  }

  /**
   * Handles mouseover events on stars.
   * Shows preview of which stars would be selected at this rating.
   */
  _onMouseOver(e) {
    if (this._readonly) return;
    const hoverValue = Number(e.target.getAttribute('data-val'));
    this.$stars.forEach(star => {
      const starVal = Number(star.getAttribute('data-val'));
      if (starVal <= hoverValue) {
        star.classList.add('hovered');
      } else {
        star.classList.remove('hovered');
      }
    });
  }

  /**
   * Handles mouse leaving the star container.
   * Clears hover preview and restores display to current rating value.
   */
  _onMouseLeave() {
    if (this._readonly) return;
    this.$stars.forEach(star => {
      star.classList.remove('hovered');
    });
  }

  /**
   * Updates visual display of stars based on current rating value.
   * Adds 'active' class to stars at or below the rating value.
   */
  _renderStars() {
    this.$stars.forEach(star => {
      const starVal = Number(star.getAttribute('data-val'));
      if (starVal <= this._value) {
        star.classList.add('active');
      } else {
        star.classList.remove('active');
      }
    });
  }
} 

/**
 * Register the custom Web Component if not already defined.
 */
if (!customElements.get('star-rating')) {
  customElements.define('star-rating', StarRating);
}
export default StarRating;