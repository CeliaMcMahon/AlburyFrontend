/**
 * @param {string} ideaId - The ID of the idea to delete.
 * @returns {Promise<boolean>} A promise that resolves to true if the idea was successfully deleted, or throws an error otherwise.
 */
export const deleteIdeaMutation = async (ideaId: string): Promise<boolean> => {
    const response = await fetch(`/api/ideas/${ideaId}`, {
      method: "DELETE",
    });

    if (!response.ok) {
      throw new Error(`Failed to delete idea with ID: ${ideaId}`);
    }
  
    return true;
  };
  