package com.tfg.cultura.api.seeder.parser;

import com.tfg.cultura.api.users.model.User;
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStream;
import java.io.InputStreamReader;
import java.nio.charset.StandardCharsets;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.function.Function;
import java.util.stream.Collectors;
import org.springframework.core.io.ClassPathResource;

public abstract class CsvParser {

	protected <T> List<T> loadCsv(String path, Function<String, T> mapper) {
		ClassPathResource resource = new ClassPathResource(path);

		try (InputStream is = resource.getInputStream();
				BufferedReader reader = new BufferedReader(new InputStreamReader(is, StandardCharsets.UTF_8))) {

			return reader.lines().skip(1).map(mapper).toList();

		} catch (IOException e) {
			throw new IllegalStateException("Error leyendo " + path, e);
		}
	}

	protected static String[] lineToParts(String line) {
		List<String> parts = new ArrayList<>();
		int fieldStart = 0;
		boolean insideQuotes = false;

		for (int index = 0; index < line.length(); index++) {
			char character = line.charAt(index);
			if (character == '\"') {
				insideQuotes = !insideQuotes;
			} else if (character == ',' && !insideQuotes) {
				parts.add(clean(line.substring(fieldStart, index)));
				fieldStart = index + 1;
			}
		}
		parts.add(clean(line.substring(fieldStart)));

		return parts.toArray(String[]::new);
	}

	protected static String parseNullableString(String value) {
		if (value == null) {
			return null;
		}

		value = clean(value);

		return value.equalsIgnoreCase("null") ? null : value;
	}

	protected static String clean(String value) {
		return value.trim().replace("\"", "").trim();
	}

	protected static List<String> parseList(String value) {

		value = clean(value);

		if (value.equals("[]") || value.equalsIgnoreCase("null") || value.isEmpty()) {
			return List.of();
		}

		return Arrays.stream(value.substring(1, value.length() - 1).split(",")).map(String::trim)
				.map(s -> s.replace("\"", "")).toList();
	}

	protected static LocalDate parseLocalDate(String value) {
		return LocalDate.parse(clean(value));
	}

	protected static LocalDate parseNullableLocalDate(String value) {
		value = parseNullableString(value);

		if (value == null) {
			return null;
		} else {
			return LocalDate.parse(value);
		}
	}

	protected static Integer parseInteger(String value) {
		if (clean(value).isEmpty() || clean(value).equalsIgnoreCase("null")) {
			return null;
		}
		value = value.trim();
		return Integer.parseInt(clean(value));
	}

	protected Set<User> getUsers(List<String> usernames, Map<String, User> usersByUsername) {

		return usernames.stream().map(username -> {
			User user = usersByUsername.get(username);

			if (user == null) {
				throw new IllegalStateException("No existe el usuario '" + username + "'");
			}

			return user;
		}).collect(Collectors.toSet());
	}

}
