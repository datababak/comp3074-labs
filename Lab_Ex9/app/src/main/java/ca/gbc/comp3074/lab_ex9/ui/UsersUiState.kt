
package ca.gbc.comp3074.lab_ex9.ui

import ca.gbc.comp3074.lab_ex9.model.User

sealed interface UsersUiState {

    data object Loading : UsersUiState

    data class Success(
        val users: List<User>
    ) : UsersUiState

    data class Error(
        val message: String
    ) : UsersUiState
}
