package com.remainfaithful.core

/**
 * Shared invite URLs. iOS 1.0.5 already shares these paths.
 * Token links open the installed app when App Links or Universal Links match.
 */
object InviteLinks {
    const val host = "www.remainfaithful.com"
    const val displayHost = "RemainFaithful.com"

    fun groupJoin(groupId: Long): String = "https://$host/join/$groupId"

    fun partnerShare(): String =
        "I would like you as my accountability partner on Remain Faithful. https://$host"

    data class Open(
        val token: String? = null,
        val type: String? = null,
        val groupId: Long? = null,
    ) {
        val hasToken: Boolean get() = !token.isNullOrBlank()
    }

    fun parse(raw: String?): Open? {
        val value = raw?.trim().orEmpty()
        if (value.isEmpty()) return null
        val uri = runCatching { java.net.URI(value) }.getOrNull() ?: return null
        val scheme = uri.scheme?.lowercase().orEmpty()
        val hostName = uri.host?.lowercase().orEmpty()
        val path = uri.path.orEmpty()
        val custom = scheme == "remainfaithful"
        val web = scheme == "https" && (hostName == host || hostName == "remainfaithful.com")
        if (!custom && !web) return null

        val query = queryMap(uri.rawQuery)
        val token = query["token"]?.takeIf { it.isNotBlank() }
        val type = when {
            query["type"] == "group" || path.contains("group") -> "group"
            query["type"] == "partner" -> "partner"
            token != null -> "partner"
            else -> null
        }
        val groupId = joinId(path) ?: query["group"]?.toLongOrNull()
        if (token == null && groupId == null && !path.startsWith("/join") &&
            !path.startsWith("/invite") && !path.startsWith("/accept-invite")
        ) {
            return if (custom) Open() else null
        }
        return Open(token = token, type = type, groupId = groupId)
    }

    private fun joinId(path: String): Long? {
        val parts = path.trim('/').split('/')
        if (parts.size >= 2 && parts[0] == "join") return parts[1].toLongOrNull()
        return null
    }

    private fun queryMap(raw: String?): Map<String, String> {
        if (raw.isNullOrBlank()) return emptyMap()
        return raw.split('&').mapNotNull { pair ->
            val idx = pair.indexOf('=')
            if (idx <= 0) return@mapNotNull null
            val key = java.net.URLDecoder.decode(pair.substring(0, idx), Charsets.UTF_8)
            val value = java.net.URLDecoder.decode(pair.substring(idx + 1), Charsets.UTF_8)
            key to value
        }.toMap()
    }
}
