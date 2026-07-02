export function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export function formatDateShort(dateStr) {
  return new Date(dateStr).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  }).toUpperCase();
}

export function getInitials(name) {
  return name ? name[0].toUpperCase() : '?';
}

export function getDisplayName(user) {
  return user?.user_metadata?.full_name || user?.email?.split('@')[0] || 'User';
}

export function getCurrentDayIndex() {
  return (new Date().getDay() + 6) % 7;
}

export function priorityColor(priority) {
  if (priority === 'High') return 'bg-red-900 text-red-300';
  if (priority === 'Medium') return 'bg-yellow-900 text-yellow-300';
  return 'bg-gray-800 text-gray-400';
}

export function categoryColor(category) {
  const colors = {
    Mindfulness: 'bg-purple-900 text-purple-300',
    Health: 'bg-green-900 text-green-300',
    Learning: 'bg-rose-900 text-rose-300',
    Fitness: 'bg-orange-900 text-orange-300',
    Career: 'bg-cyan-900 text-cyan-300',
    Personal: 'bg-pink-900 text-pink-300',
  };
  return colors[category] || 'bg-gray-800 text-gray-400';
}

export function tagColor(tag) {
  const colors = {
    Focus: 'bg-rose-900 text-rose-300',
    Grateful: 'bg-green-900 text-green-300',
    Reflection: 'bg-purple-900 text-purple-300',
    Motivation: 'bg-orange-900 text-orange-300',
  };
  return colors[tag] || 'bg-gray-800 text-gray-400';
}

export function moodEmoji(score) {
  const moods = {
    2: '\u{1F62B}',
    4: '\u{1F615}',
    6: '\u{1F642}',
    8: '\u{1F929}',
    10: '\u{1F525}',
  };
  return moods[score] || '\u{1F642}';
}
