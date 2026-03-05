import { readdirSync, statSync } from "fs";
import { join } from "path";

// 方式1：同步递归获取所有文件路径
export function getFilesSync(dirPath: string): string[] {
    const files = readdirSync(dirPath);
    return files.flatMap((file) => {
        if (file.startsWith(".")) return [];
        const fullPath = join(dirPath, file);
        if (statSync(fullPath).isDirectory()) {
            return getFilesSync(fullPath);
        }
        return fullPath;
    });
}

// 方式2：获取基础文件名（带扩展名）
export function getBaseNamesSync(dirPath: string): string[] {
    return readdirSync(dirPath).filter(
        (file) =>
            !file.startsWith(".") && // 排除隐藏文件
            file.endsWith(".md") && // 仅保留 Markdown 文件（根据需求调整）
            statSync(join(dirPath, file)).isFile()
    );
}

// 获取文件下的文章，并生成侧边栏
export function createLinks(relPath: string): { text: string; link: string }[] {
    const absDir = join(__dirname, relPath);
    // 只取 .md 文件，且把 Windows 反斜杠转换为 POSIX 正斜杠
    const basePrefix = join(__dirname, "../../");
    const pathTexts = getFilesSync(absDir)
        .filter((p) => p.endsWith(".md"))
        .map((p) => p.replace(basePrefix, "/").replace(/\\\\/g, "/"));
    console.log("路径文本：", pathTexts);
    const routes: { text: string; link: string }[] = [];
    pathTexts.forEach((p) => {
        const link = p.replace(/\.md$/, ""); // 去掉后缀
        const parts = link.split("/");
        const text = parts.pop() || "";
        if (text && text !== "index") {
            routes.push({ text, link });
        }
    });
    return routes;
}
