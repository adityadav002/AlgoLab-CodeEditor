export function wrapWithMainHarness(code, problemTitle) {
  if (!code || /\bint\s+main\s*\(/.test(code)) return code;
  const hasIostream = /#include\s*<(iostream|bits\/stdc\+\+\.h)>/.test(code);
  const header = hasIostream ? '' : '#include <iostream>\n';
  return `${header}${code.trim()}\n\nint main() {\n    std::ios_base::sync_with_stdio(false);\n    std::cin.tie(nullptr);\n\n    // Driver for: ${problemTitle || 'DSA Problem'}\n    Solution sol;\n    // TODO: Construct sample inputs and call sol.<method>(...);\n    std::cout << "Solution compiled! Add test inputs in main()." << std::endl;\n    return 0;\n}\n`;
}

const LC_PARSER_HELPERS = `
namespace _lc {
inline std::string trim(const std::string& s) {
    size_t a = 0, b = s.size();
    while (a < b && std::isspace(static_cast<unsigned char>(s[a]))) ++a;
    while (b > a && std::isspace(static_cast<unsigned char>(s[b - 1]))) --b;
    return s.substr(a, b - a);
}
inline std::vector<std::string> splitTop(const std::string& raw) {
    std::string s = trim(raw);
    if (s.size() >= 2 && s.front() == '[' && s.back() == ']') s = s.substr(1, s.size() - 2);
    s = trim(s);
    std::vector<std::string> res;
    if (s.empty()) return res;
    int depth = 0; bool inQ = false; char qc = 0; size_t start = 0;
    for (size_t i = 0; i < s.size(); ++i) {
        char c = s[i];
        if (inQ) { if (c == '\\\\') ++i; else if (c == qc) inQ = false; }
        else {
            if (c == '"' || c == '\\'') { inQ = true; qc = c; }
            else if (c == '[' || c == '{') ++depth;
            else if (c == ']' || c == '}') --depth;
            else if (c == ',' && depth == 0) { res.push_back(trim(s.substr(start, i - start))); start = i + 1; }
        }
    }
    res.push_back(trim(s.substr(start)));
    return res;
}
inline int parse_int(const std::string& s) { return std::stoi(trim(s)); }
inline long long parse_ll(const std::string& s) { return std::stoll(trim(s)); }
inline double parse_double(const std::string& s) { return std::stod(trim(s)); }
inline bool parse_bool(const std::string& s) { std::string t = trim(s); return t == "true" || t == "1"; }
inline std::string parse_string(const std::string& raw) {
    std::string s = trim(raw);
    if (s.size() >= 2 && ((s.front() == '"' && s.back() == '"') || (s.front() == '\\'' && s.back() == '\\'')))
        return s.substr(1, s.size() - 2);
    return s;
}
inline char parse_char(const std::string& raw) {
    std::string s = parse_string(raw);
    return s.empty() ? '\\0' : s[0];
}
template <typename T, typename Fn>
std::vector<T> parse_vec(const std::string& raw, Fn fn) {
    std::vector<T> out;
    for (const auto& tok : splitTop(raw)) out.push_back(fn(tok));
    return out;
}
inline void print_val(int v) { std::cout << v; }
inline void print_val(long long v) { std::cout << v; }
inline void print_val(double v) { std::cout << v; }
inline void print_val(bool v) { std::cout << (v ? "true" : "false"); }
inline void print_val(char v) { std::cout << "'" << v << "'"; }
inline void print_val(const std::string& v) { std::cout << '"' << v << '"'; }
template <typename T>
inline void print_val(const std::vector<T>& v) {
    std::cout << "[";
    for (size_t i = 0; i < v.size(); ++i) { if (i) std::cout << ","; print_val(v[i]); }
    std::cout << "]";
}
}
`;

function parseExprForType(type, lineVar) {
  switch (type) {
    case 'int': return `_lc::parse_int(${lineVar})`;
    case 'long long': return `_lc::parse_ll(${lineVar})`;
    case 'double': return `_lc::parse_double(${lineVar})`;
    case 'bool': return `_lc::parse_bool(${lineVar})`;
    case 'char': return `_lc::parse_char(${lineVar})`;
    case 'string': return `_lc::parse_string(${lineVar})`;
    case 'vector<int>': return `_lc::parse_vec<int>(${lineVar}, _lc::parse_int)`;
    case 'vector<long long>': return `_lc::parse_vec<long long>(${lineVar}, _lc::parse_ll)`;
    case 'vector<double>': return `_lc::parse_vec<double>(${lineVar}, _lc::parse_double)`;
    case 'vector<bool>': return `_lc::parse_vec<bool>(${lineVar}, _lc::parse_bool)`;
    case 'vector<char>': return `_lc::parse_vec<char>(${lineVar}, _lc::parse_char)`;
    case 'vector<string>': return `_lc::parse_vec<std::string>(${lineVar}, _lc::parse_string)`;
    case 'vector<vector<int>>':
      return `_lc::parse_vec<std::vector<int>>(${lineVar}, [](const std::string& x){ return _lc::parse_vec<int>(x, _lc::parse_int); })`;
    case 'vector<vector<char>>':
      return `_lc::parse_vec<std::vector<char>>(${lineVar}, [](const std::string& x){ return _lc::parse_vec<char>(x, _lc::parse_char); })`;
    case 'vector<vector<string>>':
      return `_lc::parse_vec<std::vector<std::string>>(${lineVar}, [](const std::string& x){ return _lc::parse_vec<std::string>(x, _lc::parse_string); })`;
    default: return null;
  }
}

export function buildLeetCodeSubmission(userCode, driverMeta) {
  if (!userCode || /\bint\s+main\s*\(/.test(userCode)) return userCode;
  if (!driverMeta) return wrapWithMainHarness(userCode, 'DSA Problem');

  const includes = [];
  if (!/#include\s*<iostream>/.test(userCode)) includes.push('#include <iostream>');
  if (!/#include\s*<vector>/.test(userCode)) includes.push('#include <vector>');
  if (!/#include\s*<string>/.test(userCode)) includes.push('#include <string>');
  if (!/#include\s*<cctype>/.test(userCode)) includes.push('#include <cctype>');

  const argDecls = driverMeta.params.map((p, idx) => {
    const expr = parseExprForType(p.type, `_line_${idx}`);
    const cppType = p.type.replace(/\bstring\b/g, 'std::string').replace(/\bvector</g, 'std::vector<');
    return `        std::string _line_${idx};\n        if (!std::getline(std::cin, _line_${idx})) break;\n        ${cppType} _arg_${idx} = ${expr};`;
  }).join('\n');

  const callArgs = driverMeta.params.map((_, idx) => `_arg_${idx}`).join(', ');
  const isVoid = driverMeta.returnType === 'void';
  const mutableIdx = driverMeta.params.findIndex((p) => p.isMutableRef);

  const invokeAndPrint = isVoid
    ? `        sol.${driverMeta.methodName}(${callArgs});\n        std::cout << "Case " << _tc << ": ";\n        _lc::print_val(_arg_${mutableIdx >= 0 ? mutableIdx : 0});\n        std::cout << "\\n";`
    : `        auto _ans = sol.${driverMeta.methodName}(${callArgs});\n        std::cout << "Case " << _tc << ": ";\n        _lc::print_val(_ans);\n        std::cout << "\\n";`;

  return `${includes.join('\n')}
${userCode.trim()}

${LC_PARSER_HELPERS}

int main() {
    std::ios_base::sync_with_stdio(false);
    std::cin.tie(nullptr);

    std::string _tline;
    if (!std::getline(std::cin, _tline)) return 0;
    int _T = std::stoi(_lc::trim(_tline));
    for (int _tc = 1; _tc <= _T; ++_tc) {
${argDecls}
        Solution sol;
${invokeAndPrint}
    }
    return 0;
}
`;
}

export function serializeTestCasesToStdin(testCases) {
  const lines = [String(testCases.length)];
  for (const tc of testCases) {
    for (const val of tc.values) {
      lines.push(String(val ?? '').replace(/\r?\n/g, ' '));
    }
  }
  return lines.join('\n') + '\n';
}
