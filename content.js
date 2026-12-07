(function () {
  if (window.__lcJavaSuggest) return;
  window.__lcJavaSuggest = true;

  // Class -> members. "name(args)" gets snippet placeholders; "NAME" = constant.
  const S = {
    Integer: ['MAX_VALUE','MIN_VALUE','parseInt(${1:s})','valueOf(${1:x})','toString(${1:i})','toBinaryString(${1:i})','bitCount(${1:i})','compare(${1:a}, ${2:b})','sum(${1:a}, ${2:b})','max(${1:a}, ${2:b})','min(${1:a}, ${2:b})','signum(${1:i})','highestOneBit(${1:i})','numberOfTrailingZeros(${1:i})'],
    Long: ['MAX_VALUE','MIN_VALUE','parseLong(${1:s})','valueOf(${1:x})','compare(${1:a}, ${2:b})','sum(${1:a}, ${2:b})','bitCount(${1:l})'],
    Double: ['MAX_VALUE','MIN_VALUE','POSITIVE_INFINITY','NEGATIVE_INFINITY','NaN','parseDouble(${1:s})','compare(${1:a}, ${2:b})'],
    Character: ['isDigit(${1:c})','isLetter(${1:c})','isLetterOrDigit(${1:c})','isUpperCase(${1:c})','isLowerCase(${1:c})','isWhitespace(${1:c})','toUpperCase(${1:c})','toLowerCase(${1:c})','getNumericValue(${1:c})','valueOf(${1:c})'],
    Math: ['max(${1:a}, ${2:b})','min(${1:a}, ${2:b})','abs(${1:x})','pow(${1:a}, ${2:b})','sqrt(${1:x})','cbrt(${1:x})','floor(${1:x})','ceil(${1:x})','round(${1:x})','random()','log(${1:x})','log10(${1:x})','floorMod(${1:a}, ${2:b})','floorDiv(${1:a}, ${2:b})','hypot(${1:a}, ${2:b})','PI','E'],
    Arrays: ['sort(${1:arr})','fill(${1:arr}, ${2:val})','asList(${1:items})','toString(${1:arr})','deepToString(${1:arr})','copyOf(${1:arr}, ${2:len})','copyOfRange(${1:arr}, ${2:from}, ${3:to})','equals(${1:a}, ${2:b})','binarySearch(${1:arr}, ${2:key})','stream(${1:arr})','hashCode(${1:arr})'],
    Collections: ['sort(${1:list})','reverse(${1:list})','max(${1:coll})','min(${1:coll})','swap(${1:list}, ${2:i}, ${3:j})','emptyList()','unmodifiableList(${1:list})','reverseOrder()','shuffle(${1:list})','frequency(${1:coll}, ${2:o})'],
    String: ['valueOf(${1:x})','join(${1:delim}, ${2:items})','format(${1:fmt}, ${2:args})','copyValueOf(${1:chars})'],
    System: ['out.println(${1})','out.print(${1})','currentTimeMillis()','nanoTime()','arraycopy(${1:src}, ${2:0}, ${3:dest}, ${4:0}, ${5:len})','exit(${1:0})'],
    Objects: ['equals(${1:a}, ${2:b})','hash(${1:values})','hashCode(${1:o})','isNull(${1:o})','nonNull(${1:o})','requireNonNull(${1:o})'],
    List: ['of(${1:items})','copyOf(${1:coll})'],
    Map: ['of(${1:k}, ${2:v})','entry(${1:k}, ${2:v})'],
    Comparator: ['comparingInt(${1:x -> x})','comparing(${1:x -> x})','naturalOrder()','reverseOrder()'],
    Collectors: ['toList()','toSet()','toMap(${1:k}, ${2:v})','joining(${1:delim})','groupingBy(${1:f})','counting()'],
    IntStream: ['range(${1:0}, ${2:n})','rangeClosed(${1:1}, ${2:n})','of(${1:values})'],
    Boolean: ['parseBoolean(${1:s})','TRUE','FALSE'],
  };

  // Instance members by type
  const COLL = ['size()','isEmpty()','contains(${1:o})','clear()','stream()','forEach(${1:x -> })','iterator()','toArray()','addAll(${1:coll})','removeAll(${1:coll})','containsAll(${1:coll})'];
  const LISTM = COLL.concat(['add(${1:e})','add(${1:idx}, ${2:e})','get(${1:i})','set(${1:i}, ${2:e})','remove(${1:i})','indexOf(${1:o})','lastIndexOf(${1:o})','subList(${1:from}, ${2:to})','sort(${1:null})','getFirst()','getLast()','removeFirst()','removeLast()']);
  const MAPM = ['put(${1:k}, ${2:v})','get(${1:k})','getOrDefault(${1:k}, ${2:def})','containsKey(${1:k})','containsValue(${1:v})','remove(${1:k})','putIfAbsent(${1:k}, ${2:v})','computeIfAbsent(${1:k}, ${2:k -> new ArrayList<>()})','computeIfPresent(${1:k}, ${2:(k, v) -> v})','compute(${1:k}, ${2:(k, v) -> v})','merge(${1:k}, ${2:1}, ${3:Integer::sum})','keySet()','values()','entrySet()','size()','isEmpty()','clear()','forEach(${1:(k, v) -> })','firstKey()','lastKey()','floorKey(${1:k})','ceilingKey(${1:k})','higherKey(${1:k})','lowerKey(${1:k})','firstEntry()','lastEntry()','pollFirstEntry()','pollLastEntry()'];
  const SETM = COLL.concat(['add(${1:e})','remove(${1:o})','first()','last()','floor(${1:e})','ceiling(${1:e})','higher(${1:e})','lower(${1:e})','pollFirst()','pollLast()']);
  const QUEUEM = COLL.concat(['add(${1:e})','offer(${1:e})','poll()','peek()','remove()','element()','push(${1:e})','pop()','offerFirst(${1:e})','offerLast(${1:e})','pollFirst()','pollLast()','peekFirst()','peekLast()','addFirst(${1:e})','addLast(${1:e})','removeFirst()','removeLast()','getFirst()','getLast()']);
  const STRM = ['length()','charAt(${1:i})','substring(${1:from})','substring(${1:from}, ${2:to})','indexOf(${1:s})','lastIndexOf(${1:s})','contains(${1:s})','equals(${1:o})','equalsIgnoreCase(${1:s})','compareTo(${1:s})','isEmpty()','isBlank()','trim()','strip()','split(${1:regex})','toCharArray()','toUpperCase()','toLowerCase()','startsWith(${1:s})','endsWith(${1:s})','replace(${1:a}, ${2:b})','replaceAll(${1:regex}, ${2:r})','chars()','concat(${1:s})','repeat(${1:n})','matches(${1:regex})','hashCode()','intern()'];
  const SBM = ['append(${1:x})','insert(${1:idx}, ${2:x})','reverse()','toString()','length()','charAt(${1:i})','deleteCharAt(${1:i})','delete(${1:from}, ${2:to})','setCharAt(${1:i}, ${2:c})','setLength(${1:n})','indexOf(${1:s})','replace(${1:from}, ${2:to}, ${3:s})','isEmpty()'];
  const ARRM = ['length','clone()'];
  const NODEM = ['val','next','left','right'];
  const INST = {
    List: LISTM, ArrayList: LISTM, LinkedList: LISTM.concat(QUEUEM), Vector: LISTM,
    Map: MAPM, HashMap: MAPM, TreeMap: MAPM, LinkedHashMap: MAPM,
    Set: SETM, HashSet: SETM, TreeSet: SETM, LinkedHashSet: SETM,
    Queue: QUEUEM, Deque: QUEUEM, ArrayDeque: QUEUEM, PriorityQueue: QUEUEM, Stack: QUEUEM.concat(['search(${1:o})']),
    String: STRM, StringBuilder: SBM, StringBuffer: SBM,
    ListNode: NODEM, TreeNode: NODEM, Node: NODEM,
  };

  const SNIPPETS = {
    'fori': 'for (int ${1:i} = 0; ${1:i} < ${2:n}; ${1:i}++) {\n\t$0\n}',
    'foreach': 'for (${1:int} ${2:x} : ${3:arr}) {\n\t$0\n}',
    'while': 'while (${1:cond}) {\n\t$0\n}',
    'sout': 'System.out.println(${1});',
    'ifelse': 'if (${1:cond}) {\n\t$0\n} else {\n\t\n}',
    'hm': 'Map<${1:Integer}, ${2:Integer}> ${3:map} = new HashMap<>();',
    'al': 'List<${1:Integer}> ${2:list} = new ArrayList<>();',
    'hs': 'Set<${1:Integer}> ${2:set} = new HashSet<>();',
    'pq': 'PriorityQueue<${1:Integer}> ${2:pq} = new PriorityQueue<>(${3});',
    'dq': 'Deque<${1:Integer}> ${2:dq} = new ArrayDeque<>();',
    'imax': 'Integer.MAX_VALUE',
    'imin': 'Integer.MIN_VALUE',
  };

  const KEYWORDS = ['int','long','double','char','boolean','String','void','return','new','null','true','false','if','else','for','while','do','break','continue','switch','case','default','class','static','final','public','private','this','instanceof','try','catch','finally','throw','throws'];
  const TYPES = ['List','ArrayList','LinkedList','Map','HashMap','TreeMap','LinkedHashMap','Set','HashSet','TreeSet','LinkedHashSet','Queue','Deque','ArrayDeque','PriorityQueue','Stack','StringBuilder','Integer','Long','Double','Character','Boolean','Math','Arrays','Collections','Objects','System','Comparator','Collectors','IntStream','Optional','Iterator'];

  // Find declared variable types in the current file: "List<Integer> res", "int[] dp", "StringBuilder sb"
  function inferTypes(src) {
    const map = {};
    const re = /\b([A-Za-z_]\w*)(?:<[^;=(){}]*?>)?(\[\])*\s+([a-z_]\w*)\s*(?=[=;,):])/g;
    let m;
    while ((m = re.exec(src))) {
      const type = m[1], isArr = !!m[2];
      if (['return','new','else','throw','case'].includes(type)) continue;
      map[m[3]] = isArr ? '[]' : type;
    }
    return map;
  }

  function item(monaco, label, insert, kind, range, detail) {
    const isConst = !/[(]/.test(label) && /^[A-Z_]+$/.test(label);
    const name = label.replace(/\(.*$/, '');
    return {
      label: name + (/[(]/.test(label) ? '()' : ''),
      kind: isConst ? monaco.languages.CompletionItemKind.Constant : kind,
      insertText: insert,
      insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
      range, detail, sortText: '0' + name,
    };
  }

  function register(monaco) {
    monaco.languages.registerCompletionItemProvider('java', {
      triggerCharacters: ['.'],
      provideCompletionItems(model, position) {
        const word = model.getWordUntilPosition(position);
        const range = { startLineNumber: position.lineNumber, endLineNumber: position.lineNumber, startColumn: word.startColumn, endColumn: word.endColumn };
        const before = model.getValueInRange({ startLineNumber: position.lineNumber, startColumn: 1, endLineNumber: position.lineNumber, endColumn: word.startColumn });
        const K = monaco.languages.CompletionItemKind;
        const dot = before.match(/([A-Za-z_]\w*)\s*\.\s*$/);

        if (dot) {
          const owner = dot[1];
          let list = null, kind = K.Method, detail = owner;
          if (S[owner]) { list = S[owner]; kind = K.Method; }
          else {
            const t = inferTypes(model.getValue())[owner];
            if (t === '[]') list = ARRM;
            else if (t && INST[t]) list = INST[t];
            if (t) detail = t;
          }
          if (!list) return { suggestions: [] };
          return { suggestions: list.map(l => item(monaco, l, l, /^[a-z]+$/.test(l) ? K.Field : kind, range, detail)) };
        }

        const out = [];
        KEYWORDS.forEach(k => out.push({ label: k, kind: K.Keyword, insertText: k, range }));
        TYPES.forEach(t => out.push({ label: t, kind: K.Class, insertText: t, range }));
        Object.keys(SNIPPETS).forEach(k => out.push({ label: k, kind: K.Snippet, insertText: SNIPPETS[k], insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, range, detail: 'snippet' }));
        return { suggestions: out };
      },
    });
  }

  let registered = false;
  let tries = 0;
  const log = (...a) => console.log('[LC Java Suggest]', ...a);
  log('loaded');

  function ready(monaco) {
    if (!monaco || !monaco.languages || !monaco.editor) return false;
    if (!registered) { register(monaco); registered = true; log('Java provider registered'); }
    try {
      monaco.editor.getEditors().forEach(ed => ed.updateOptions({
        quickSuggestions: { other: true, comments: false, strings: false },
        suggestOnTriggerCharacters: true,
        wordBasedSuggestions: 'currentDocument',
        snippetSuggestions: 'inline',
      }));
    } catch (e) {}
    return true;
  }

  const timer = setInterval(() => {
    tries++;
    if (ready(window.monaco)) return;
    // Fallback: LeetCode loads Monaco through an AMD loader
    try {
      if (typeof window.require === 'function' && !window.__lcAmdAsked) {
        window.__lcAmdAsked = true;
        window.require(['vs/editor/editor.main'], m => { ready(m || window.monaco); }, () => { window.__lcAmdAsked = false; });
      }
    } catch (e) {}
    if (tries === 20) log('Monaco not found yet. window.monaco =', typeof window.monaco);
  }, 1000);
})();
