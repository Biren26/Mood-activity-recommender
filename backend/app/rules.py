MOOD_RULES = {
    "happy":    {5: ["exercise", "social", "study", "music"],       4: ["exercise", "social", "music", "study"],   3: ["music", "yoga", "journaling", "study"],     2: ["yoga", "journaling", "meditation", "music"], 1: ["meditation", "journaling", "yoga", "music"]},
    "calm":     {5: ["meditation", "yoga", "journaling", "nature_walk"], 4: ["meditation", "yoga", "nature_walk", "journaling"], 3: ["yoga", "meditation", "music", "journaling"], 2: ["meditation", "music", "journaling", "yoga"], 1: ["meditation", "music", "rest", "journaling"]},
    "sad":      {5: ["meditation", "nature_walk", "journaling", "music"], 4: ["meditation", "nature_walk", "journaling", "social"], 3: ["music", "journaling", "nature_walk", "meditation"], 2: ["music", "journaling", "meditation", "social"], 1: ["music", "rest", "meditation", "journaling"]},
    "anxious":  {5: ["breathing", "grounding", "yoga", "journaling"], 4: ["breathing", "yoga", "meditation", "journaling"], 3: ["yoga", "meditation", "music", "journaling"], 2: ["meditation", "music", "yoga", "journaling"], 1: ["meditation", "music", "rest", "journaling"]},
    "tired":    {5: ["rest", "meditation", "music", "breathing"], 4: ["rest", "music", "meditation", "yoga"], 3: ["music", "rest", "meditation", "yoga"], 2: ["rest", "music", "meditation", "nature_walk"], 1: ["rest", "music", "meditation", "journaling"]},
    "focused":  {5: ["study", "exercise", "creative", "music"],  4: ["study", "creative", "exercise", "music"], 3: ["study", "creative", "music", "meditation"],  2: ["study", "music", "meditation", "journaling"], 1: ["meditation", "study", "music", "journaling"]},
    "stressed": {5: ["breathing", "exercise", "yoga", "meditation"], 4: ["exercise", "yoga", "breathing", "meditation"], 3: ["yoga", "meditation", "music", "journaling"], 2: ["meditation", "music", "yoga", "journaling"], 1: ["meditation", "music", "rest", "journaling"]},
}


def get_recommended_categories(mood: str, intensity: int) -> list:
    mood_map = MOOD_RULES.get(mood.lower(), {})
    intensity = max(1, min(5, intensity))
    return mood_map.get(intensity, ["meditation", "music", "yoga", "journaling"])