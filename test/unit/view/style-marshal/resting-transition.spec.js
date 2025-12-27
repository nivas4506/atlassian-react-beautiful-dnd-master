// @flow
import getStyles from '../../../../src/view/use-style-marshal/get-styles';

it('should have a transition on the resting style for draggable items', () => {
    const contextId = 'test-context';
    const styles = getStyles(contextId);

    // Checking for 'transition' string in the resting styles.
    // The drag handle styles are also in 'resting', but they only set cursor.
    // So 'transition' should only be present if draggable resting style is set correctly.
    expect(styles.resting).toEqual(expect.stringContaining('transition'));
});
